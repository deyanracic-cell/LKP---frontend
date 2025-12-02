// utils/exportProductivityToExcel.ts
import type { ColumnsType } from 'antd/es/table';
import dayjs from 'dayjs';
import ExcelJS from 'exceljs';
import { saveAs } from 'file-saver';
import type { GroupRow, LeafRow, Row } from 'types';
import { fmtSecs } from 'utils/merchandising';

export const SHEET_NAME = 'Продуктивность';
export const FILE_NAME_PREFIX = 'productivity';

type Params = {
    rows: Row[];
    columns: ColumnsType<Row>;
};

const isGroupRow = (r: Row): r is GroupRow => r.isGroup === true;

const formatDate = (iso?: string): string => (iso ? dayjs(iso).format('DD.MM.YYYY') : '');

const formatNum = (n?: number, maxFractionDigits?: number): string => {
    if (typeof n !== 'number') return '';
    return maxFractionDigits !== undefined
        ? n.toLocaleString('ru-RU', { maximumFractionDigits: maxFractionDigits })
        : n.toLocaleString('ru-RU');
};

const formatSecs = (secs?: number): string => fmtSecs(secs) ?? '';

const sumDefined = (nums: (number | undefined)[]): number | undefined => {
    let has = false;
    let acc = 0;
    nums.forEach((v) => {
        if (typeof v === 'number') {
            acc += v;
            has = true;
        }
    });
    return has ? acc : undefined;
};

export async function exportProductivityReportToExcel({ rows, columns }: Params): Promise<void> {
    if (!rows.length) return;

    // ===== подготовим grand-итог на основе верхнеуровневых групп =====
    const groups = rows.filter(isGroupRow);
    const grandQuantity = sumDefined(groups.map((g) => g.quantity));
    const grandSkuPerHour = sumDefined(groups.map((g) => g.skuPerHour));
    const grandSecondsPlan = sumDefined(groups.map((g) => g.secondsPlan));
    const grandSecondsFact = sumDefined(groups.map((g) => g.secondsFact));
    const grandSecondsDiv = sumDefined(groups.map((g) => g.secondsDivergence));

    // ===== создаём книгу/лист =====
    const wb = new ExcelJS.Workbook();
    const ws = wb.addWorksheet(SHEET_NAME);

    // группировка (outline): заголовок сверху, кнопки слева
    ws.properties.outlineProperties = { summaryBelow: false, summaryRight: false };

    // заголовки из columns
    const headers = columns.map((c) => (typeof c.title === 'string' ? c.title : ''));
    ws.addRow(headers).font = { bold: true };

    // авто-ширина по сформированным строкам
    const widths: number[] = headers.map((h) => h.length + 2);
    const bump = (cells: string[]) => {
        cells.forEach((v, i) => {
            const len = v.length;
            if (len + 2 > widths[i]) widths[i] = len + 2;
        });
    };

    // Рекурсивная запись строки + вложенности. Все ячейки -> строки.
    const addExcelRow = (r: Row, level: number): void => {
        let line: string[];

        if (isGroupRow(r)) {
            // Строка магазина с суммами по магазину
            line = [
                r.storeName,
                '', // дата
                '', // вид операции
                '', // ед. изм.
                '', // ФИО
                formatNum(r.quantity),
                formatNum(r.skuPerHour, 2),
                formatSecs(r.secondsPlan),
                formatSecs(r.secondsFact),
                formatSecs(r.secondsDivergence),
            ];

            const row = ws.addRow(line);
            row.font = { bold: true };
            row.outlineLevel = level;
            bump(line);

            // дети: агрегаты/детали (LeafRow)
            r.children.forEach((child) => addExcelRow(child, level + 1));
            return;
        }

        // LeafRow
        const leaf: LeafRow = r;
        line = [
            '', // колонка "магазин" у деталей пустая
            formatDate(leaf.date),
            leaf.typeOfOperation ?? '',
            leaf.unit ?? '',
            leaf.merchandiserName ?? '',
            formatNum(leaf.quantity),
            formatNum(leaf.skuPerHour, 2),
            formatSecs(leaf.secondsPlan),
            formatSecs(leaf.secondsFact),
            formatSecs(leaf.secondsDivergence),
        ];

        const added = ws.addRow(line);
        added.outlineLevel = level;
        bump(line);

        // Если у агрегированной строки есть детали — добавим их на следующий уровень
        if (leaf.children && leaf.children.length > 0) {
            leaf.children.forEach((c) => addExcelRow(c, level + 1));
        }
    };

    // верхний уровень
    rows.forEach((r) => addExcelRow(r, 0));

    // гранд-итог (как внизу таблицы)
    const grandLine: string[] = [
        'Итого',
        '',
        '',
        '',
        '',
        formatNum(grandQuantity),
        formatNum(grandSkuPerHour, 2),
        formatSecs(grandSecondsPlan),
        formatSecs(grandSecondsFact),
        formatSecs(grandSecondsDiv),
    ];
    const grandRow = ws.addRow(grandLine);
    grandRow.font = { bold: true, color: { argb: 'FFFF0000' } };
    bump(grandLine);

    // ширины колонок
    widths.forEach((w, i) => {
        ws.getColumn(i + 1).width = Math.min(60, w);
    });

    // сохраняем
    const buf = await wb.xlsx.writeBuffer();
    const fileName = `${FILE_NAME_PREFIX}_${dayjs().format('YYYY-MM-DD_HH-mm')}.xlsx`;
    saveAs(
        new Blob([buf], {
            type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        }),
        fileName,
    );
}
