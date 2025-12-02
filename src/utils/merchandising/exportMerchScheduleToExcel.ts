// utils/merchandising/exportMerchScheduleToExcel.ts
import type { ColumnType } from 'antd/es/table';
import type { Dayjs } from 'dayjs';
import dayjs from 'dayjs';
import ExcelJS from 'exceljs';
import { saveAs } from 'file-saver';
import { SchedulesRow } from 'types/merchandisingScheduleReport';
import { fmtHM } from 'utils/dayjsHelper';

export const MERCH_SCHEDULE_SHEET_NAME = 'График мерчандайзеров';
export const MERCH_SCHEDULE_FILE_PREFIX = 'merch_schedule';

type ExportColumn = ColumnType<SchedulesRow> & {
    type?: string;
    date?: Dayjs;
};

type Params = {
    data: SchedulesRow[];
    columns: ReadonlyArray<ExportColumn>;
};

const isString = (v: unknown): v is string => typeof v === 'string';

/** Заголовок колонки */
const headerFromColumn = (col: ExportColumn): string => {
    // проверка на то что колонка содержит дату
    if (col.type === 'date' && col.date) {
        return dayjs(col.date).format('DD.MM');
    }

    // так как title может быть реакт-нодой, делаем проверку на строку для title
    if (isString(col.title)) return col.title;
    if (col.key === '__index') return '№';
    return '';
};

/** Значение ячейки как строка */
const valueForCell = (col: ExportColumn, row: SchedulesRow, rowIndex: number): string => {
    // "№"
    if (col.key === '__index') return `${rowIndex + 1}`;

    // дата-колонка: time "HH:mm–HH:mm" из row.schedule по номеру дня
    if (col.type === 'date' && col.date) {
        const dayNumber = dayjs(col.date).date();
        const list = row.schedule || [];
        const found = list.find((s) => s.dayNumber === dayNumber);
        if (!found) return '';
        const start = fmtHM(found.start);
        const end = fmtHM(found.end);
        return start && end ? `${start}–${end}` : '';
    }

    // обычные поля по известным dataIndex
    if (col.dataIndex === 'merchandiserName') return row.merchandiserName;
    if (col.dataIndex === 'storeName') return row.storeName;
    if (col.dataIndex === 'responsible') return row.responsible;

    if (col.dataIndex === 'productGroups') {
        return row.productGroups;
    }

    if (col.dataIndex === 'totalNumberOfHours') {
        return String(row.totalNumberOfHours.toFixed(1));
    }

    return '';
};

export async function exportMerchScheduleToExcel({ data, columns }: Params): Promise<void> {
    if (!data.length) return;

    const headers = columns.map((c) => headerFromColumn(c));

    // 3) Книга/лист
    const wb = new ExcelJS.Workbook();
    const ws = wb.addWorksheet(MERCH_SCHEDULE_SHEET_NAME);

    ws.addRow(headers).font = { bold: true };

    // 4) Простая авто-ширина
    const widths: number[] = headers.map((h) => h.length);
    data.forEach((row, idx) => {
        const line = columns.map((c) => valueForCell(c, row, idx)); // одна «плоская» строка
        ws.addRow(line);
        line.forEach((val, i) => {
            const len = val.length + 2;
            if (len > widths[i]) widths[i] = len;
        });
    });

    // применяем ширины
    widths.forEach((w, i) => {
        ws.getColumn(i + 1).width = Math.min(60, w);
    });

    // 5) Сохранение
    const buf = await wb.xlsx.writeBuffer();
    const fileName = `${MERCH_SCHEDULE_FILE_PREFIX}_${dayjs().format('YYYY-MM-DD_HH-mm')}.xlsx`;
    saveAs(
        new Blob([buf], {
            type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        }),
        fileName,
    );
}
