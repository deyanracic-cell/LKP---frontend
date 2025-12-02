import type { ColumnsType } from 'antd/es/table';
import dayjs from 'dayjs';
import ExcelJS from 'exceljs';
import { saveAs } from 'file-saver';
import type { IMerchandisersDeactivationReportItem } from 'types/merchandisersDeactivationReport';

import 'dayjs/locale/ru';

dayjs.locale('ru');

const DEACTIVATION_SHEET_NAME = 'Деактивации';
const DEACTIVATION_FILE_PREFIX = 'отчет_по_деактивации';

type Params = {
    data: IMerchandisersDeactivationReportItem[];
    columns: ColumnsType<IMerchandisersDeactivationReportItem>;
};

const headerFromTitle = (title: unknown): string => (typeof title === 'string' ? title : '');

const valueByKey = (row: IMerchandisersDeactivationReportItem, key: string): string => {
    if (key === 'merchandiserName') return row.merchandiserName ?? '';
    if (key === 'period') return dayjs(row.period).format('DD.MM.YYYY');
    if (key === 'reasonForDeactivation') return row.reasonForDeactivation ?? '';
    if (key === 'userName') return row.userName ?? '';
    return '';
};

export async function exportDeactivationReportToExcel({ data, columns }: Params): Promise<void> {
    if (!data.length) return;

    const wb = new ExcelJS.Workbook();
    const ws = wb.addWorksheet(DEACTIVATION_SHEET_NAME);

    // Заголовки и порядок ключей берём из columns
    const headers = columns.map((c) => headerFromTitle(c.title));
    const keys = columns.map((c) => (typeof c.key === 'string' ? c.key : ''));

    ws.addRow(headers).font = { bold: true };

    const body: string[][] = data.map((row) => keys.map((k) => valueByKey(row, k)));

    body.forEach((r) => ws.addRow(r));

    // Простая авто-ширина
    const widths: number[] = headers.map((h) => h.length);
    body.forEach((r) => {
        r.forEach((val, i) => {
            const len = `${val}`.length;
            if (len + 2 > widths[i]) widths[i] = len + 2;
        });
    });
    widths.forEach((w, i) => {
        ws.getColumn(i + 1).width = Math.min(60, w);
    });

    const buf = await wb.xlsx.writeBuffer();
    const fileName = `${DEACTIVATION_FILE_PREFIX}_${dayjs().format('YYYY-MM-DD_HH-mm')}.xlsx`;
    saveAs(
        new Blob([buf], {
            type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        }),
        fileName,
    );
}
