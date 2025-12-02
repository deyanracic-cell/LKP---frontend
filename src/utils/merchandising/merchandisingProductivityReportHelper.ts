import dayjs from 'dayjs';
import { GroupRow, LeafRow } from 'types';

import {
    IProductivityReportApi,
    IProductivityReportItem,
} from '../../api/merchandisingProductivityReport/types';

/** Дополняет число слева нулём до двух символов: 3 -> "03" */
const pad2 = (n: number) => String(n).padStart(2, '0');

/**
 * Преобразует секунды в строку формата "HH:MM".
 * Отрицательные значения выводятся с префиксом "-".
 */
export const fmtSecs = (secs?: number) => {
    if (secs == null) return '';
    const sign = secs < 0 ? '-' : '';
    const a = Math.abs(secs);
    const d = dayjs.duration(a, 'seconds');
    const h = Math.floor(d.asHours());
    const m = d.minutes();
    return `${sign}${pad2(h)}:${pad2(m)}`;
};

/**
 * Безопасная сумма: складывает только числа,
 * игнорируя null/undefined.
 */
export const sum = (arr: ReadonlyArray<number | null | undefined>): number =>
    arr.reduce<number>((total, v) => (typeof v === 'number' ? total + v : total), 0);

/**
 * «Экранная» сумма времени в секундах:
 * у КАЖДОГО значения сначала отбрасываем секунды до целых минут,
 * затем суммируем (с учётом знака).
 * Нужно, чтобы итог совпадал с тем, что видит пользователь в колонках HH:MM.
 */
export const sumTimeSecondsTruncated = (arr: ReadonlyArray<number | null | undefined>): number =>
    arr.reduce<number>((total, v) => {
        if (typeof v !== 'number') return total;
        const sign = v < 0 ? -1 : 1;
        const wholeMinutesInSeconds = Math.floor(Math.abs(v) / 60) * 60;
        return total + sign * wholeMinutesInSeconds;
    }, 0);

/** Генератор уникальных ключей для строк таблицы */
const makeKeyGen = () => {
    let i = 0;
    return () => `${++i}`;
};

/** Группировка записей по дате (ключ в формате YYYY-MM-DD) */
const groupByDate = (items: IProductivityReportItem[]) => {
    const byDate = new Map<string, IProductivityReportItem[]>();
    // eslint-disable-next-line no-restricted-syntax
    for (const it of items) {
        const key = dayjs(it.date).format('YYYY-MM-DD');
        const bucket = byDate.get(key);
        if (bucket) bucket.push(it);
        else byDate.set(key, [it]);
    }
    return byDate;
};

/** Группировка записей (внутри дня) по виду операции */
const groupByOperation = (items: IProductivityReportItem[]) => {
    const byType = new Map<string, IProductivityReportItem[]>();
    // eslint-disable-next-line no-restricted-syntax
    for (const it of items) {
        const bucket = byType.get(it.typeOfOperation);
        if (bucket) bucket.push(it);
        else byType.set(it.typeOfOperation, [it]);
    }
    return byType;
};

/** Группировка записей (внутри вида операции) по мерчандайзеру */
const groupByMerch = (items: IProductivityReportItem[]) => {
    const byMerch = new Map<string, IProductivityReportItem[]>();
    // eslint-disable-next-line no-restricted-syntax
    for (const it of items) {
        const merchKey = it.merchandiserName; // если нужно, можно заменить на GUID it.merchandiser
        const bucket = byMerch.get(merchKey);
        if (bucket) bucket.push(it);
        else byMerch.set(merchKey, [it]);
    }
    return byMerch;
};

/** Отсортировать ключи Map строково/локализованно */
const sortedKeys = (m: Map<string, unknown>) =>
    Array.from(m.keys()).sort((a, b) => a.localeCompare(b, 'ru'));

/** Посчитать агрегаты для мерча за день и вид операции (как в UI: секунды режем до минут) */
const aggregateMerchDayType = (items: IProductivityReportItem[]) => ({
    quantity: sum(items.map((i) => i.quantity)),
    skuPerHour: sum(items.map((i) => i.skuPerHour)),
    secondsPlan: sumTimeSecondsTruncated(items.map((i) => i.secondsPlan)),
    secondsFact: sumTimeSecondsTruncated(items.map((i) => i.secondsFact)),
    secondsDivergence: sumTimeSecondsTruncated(items.map((i) => i.secondsDivergence)),
});

/** Построить дочерние строки-детали для агрегата мерча (ед. измерения показываем «внутри») */
const buildDetailRows = (items: IProductivityReportItem[], nextKey: () => string): LeafRow[] =>
    items.map((it) => ({
        key: nextKey(),
        isDetail: true,
        unit: it.unit,
        merchandiserName: '',

        quantity: it.quantity,
        skuPerHour: it.skuPerHour,
        secondsPlan: it.secondsPlan,
        secondsFact: it.secondsFact,
        secondsDivergence: it.secondsDivergence,
    }));

/** Нужно ли показывать дату в агрегированной строке мерча в рамках текущего дня */
const shouldShowDate = (
    isFirstRowOfDay: boolean,
    prevMerchForDay: string | null,
    currentMerch: string,
) => isFirstRowOfDay || (prevMerchForDay !== null && prevMerchForDay !== currentMerch);

/** Посчитать итоги по магазину (кладём прямо в group-row) */
const computeStoreTotals = (block: IProductivityReportApi) => ({
    quantity: sum(block.data.map((c) => c.quantity)),
    skuPerHour: sum(block.data.map((c) => c.skuPerHour)),
    secondsPlan: sumTimeSecondsTruncated(block.data.map((c) => c.secondsPlan)),
    secondsFact: sumTimeSecondsTruncated(block.data.map((c) => c.secondsFact)),
    secondsDivergence: sumTimeSecondsTruncated(block.data.map((c) => c.secondsDivergence)),
});

/** Создать «родительскую» строку магазина с пустыми детьми */
const createStoreGroupRow = (storeName: string, nextKey: () => string): GroupRow => ({
    key: nextKey(),
    isGroup: true,
    storeName,
    children: [],
});

/**
 * Построить структуру строк для таблицы:
 * Магазин → День → Вид операции → Мерч (агрегат) → Детали
 *
 * - Дата печатается на первой строке дня и при смене мерча в рамках дня.
 * - Ед. измерения выводятся в строках-деталях.
 * - Итоги по магазину кладём в саму строку магазина.
 */
export const buildRowsByStore = (blocks: IProductivityReportApi[]): GroupRow[] => {
    const nextKey = makeKeyGen();
    const result: GroupRow[] = [];

    // eslint-disable-next-line no-restricted-syntax
    for (const block of blocks) {
        // 1) Строка магазина (группа)
        const storeGroupRow = createStoreGroupRow(block.storeName, nextKey);

        // 2) Группировка по дате
        const byDate = groupByDate(block.data);
        const dateKeys = Array.from(byDate.keys()).sort();

        // eslint-disable-next-line no-restricted-syntax
        for (const dayKey of dateKeys) {
            const dayItems = byDate.get(dayKey)!;

            // 3) Внутри дня — группировка по виду операции
            const byType = groupByOperation(dayItems);
            const typeKeys = sortedKeys(byType);

            let isFirstRowOfDay = true;
            let prevMerchForDay: string | null = null;

            // eslint-disable-next-line no-restricted-syntax
            for (const typeName of typeKeys) {
                const typeItems = byType.get(typeName)!;

                // 4) Внутри вида — группировка по мерчу
                const byMerch = groupByMerch(typeItems);
                const merchKeys = sortedKeys(byMerch);

                let isFirstRowOfType = true;

                // eslint-disable-next-line no-restricted-syntax
                for (const merchName of merchKeys) {
                    const merchItems = byMerch.get(merchName)!;

                    // 5) Агрегаты по мерчу за день+вид
                    const totals = aggregateMerchDayType(merchItems);

                    // 6) Детали (ед. измерения «внутри»)
                    const details = buildDetailRows(merchItems, nextKey);

                    // 7) Вычисляем, печатать ли дату/вид операции в текущей агрегированной строке
                    const showDate = shouldShowDate(isFirstRowOfDay, prevMerchForDay, merchName);
                    const showType = isFirstRowOfType;

                    // 8) Добавляем агрегированную строку мерча
                    storeGroupRow.children.push({
                        key: nextKey(),
                        isAgg: true,

                        date: showDate ? dayItems[0].date : undefined,
                        typeOfOperation: showType ? typeName : undefined,
                        merchandiserName: merchName,

                        quantity: totals.quantity,
                        skuPerHour: totals.skuPerHour,
                        secondsPlan: totals.secondsPlan,
                        secondsFact: totals.secondsFact,
                        secondsDivergence: totals.secondsDivergence,

                        children: details,
                    });

                    // 9) Сдвигаем флаги для следующей строки
                    prevMerchForDay = merchName;
                    if (isFirstRowOfDay) isFirstRowOfDay = false;
                    if (isFirstRowOfType) isFirstRowOfType = false;
                }
            }
        }

        // 10) Итоги по магазину — в сам group-row
        const storeTotals = computeStoreTotals(block);
        storeGroupRow.quantity = storeTotals.quantity;
        storeGroupRow.skuPerHour = storeTotals.skuPerHour;
        storeGroupRow.secondsPlan = storeTotals.secondsPlan;
        storeGroupRow.secondsFact = storeTotals.secondsFact;
        storeGroupRow.secondsDivergence = storeTotals.secondsDivergence;

        result.push(storeGroupRow);
    }

    // 11) Отсортировать магазины по названию
    return result.sort((a, b) => a.storeName.localeCompare(b.storeName, 'ru'));
};

/** общий итог по всем магазинам: считаем по агрегированным строкам */
export const computeGrandTotals = (groups: GroupRow[]) => {
    const items: LeafRow[] = [];
    groups.forEach((g) =>
        g.children.forEach((c) => {
            if (c.isAgg) items.push(c);
        }),
    );
    return {
        quantity: sum(items.map((i) => i.quantity)),
        skuPerHour: sum(items.map((i) => i.skuPerHour)),
        secondsPlan: sumTimeSecondsTruncated(items.map((i) => i.secondsPlan)),
        secondsFact: sumTimeSecondsTruncated(items.map((i) => i.secondsFact)),
        secondsDivergence: sumTimeSecondsTruncated(items.map((i) => i.secondsDivergence)),
    };
};
