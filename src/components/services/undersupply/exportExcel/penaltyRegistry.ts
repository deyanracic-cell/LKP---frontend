import { PenaltyRegistryResponse } from 'api/undersupply/types';
import { EXCELJS_BORDER } from 'const/constants';
import ExcelJS from 'exceljs';
import { saveAs } from 'file-saver';

export const downloadExcelPenaltyRegistry = async (tableContent: PenaltyRegistryResponse[]) => {
    const workbook = new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet('Реестр штрафов');

    const headerRow1 = ['Период', 'Производитель', 'Сегмент', 'УС, %', 'Формат', 'Промо'];
    const headerRow2 = new Array(6).fill('');

    headerRow1.push('Недопоставка', '');
    headerRow2.push('Количество', 'Сумма');

    headerRow1.push('Штраф', '');
    headerRow2.push('Процент', 'Сумма');

    headerRow1.push('Решение ООО "ДВ НЕВАДА"', '', '');
    headerRow2.push('Статус', 'К оплате', 'Комментарий');

    headerRow1.push('Решение поставщика', '');
    headerRow2.push('Статус', 'Действие');

    const excelHeaderRow1 = sheet.addRow(headerRow1);
    excelHeaderRow1.eachCell((cell) => {
        cell.font = { bold: true };
        cell.alignment = { horizontal: 'center', vertical: 'middle' };
        cell.border = EXCELJS_BORDER;
    });

    const excelHeaderRow2 = sheet.addRow(headerRow2);
    excelHeaderRow2.eachCell((cell) => {
        cell.font = { bold: true };
        cell.alignment = { horizontal: 'center' };
        cell.border = EXCELJS_BORDER;
    });

    // Объединяем ячейки
    sheet.mergeCells(1, 1, 2, 1);
    sheet.mergeCells(1, 2, 2, 2);
    sheet.mergeCells(1, 3, 2, 3);
    sheet.mergeCells(1, 4, 2, 4);
    sheet.mergeCells(1, 5, 2, 5);
    sheet.mergeCells(1, 6, 2, 6);
    sheet.mergeCells(1, 7, 1, 8);
    sheet.mergeCells(1, 9, 1, 10);
    sheet.mergeCells(1, 11, 1, 13);
    sheet.mergeCells(1, 14, 1, 15);

    tableContent.forEach((row) => {
        const rowData = [
            row?.date,
            row?.producer,
            row?.segment?.trim(),
            row?.serviceLevel,
            row?.format,
            row?.promoValue,
            row?.quantity,
            row?.sum,
            row?.penaltyPercentage,
            row?.penaltySum,
            row?.managerSolution,
            row?.amountToPay,
            row?.comment,
            row?.supplierSolution,
            '',
        ];

        const dataRow = sheet.addRow(rowData);

        dataRow.eachCell((cell) => {
            cell.border = EXCELJS_BORDER;
            cell.alignment = { horizontal: 'center' };
        });
    });

    // Автоширина столбцов
    sheet.columns.forEach((column) => {
        let maxLength = 0;
        column.eachCell?.({ includeEmpty: true }, (cell) => {
            const value = cell.value ? cell.value.toString() : '';
            maxLength = Math.max(maxLength, value.length);
        });
        column.width = maxLength + 2;
    });

    const buffer = await workbook.xlsx.writeBuffer();
    const blob = new Blob([buffer], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    });
    saveAs(blob, `Реестр штрафов.xlsx`);
};
