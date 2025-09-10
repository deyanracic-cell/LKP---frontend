import { EXCELJS_BORDER } from 'const/constants';
import dayjs from 'dayjs';
import ExcelJS from 'exceljs';
import { saveAs } from 'file-saver';
import { DateFormat, IOutsourcingSheetCompletedTemplProps } from 'types';

const getColumns = (currDateFrom: Date, currDateTo: Date) => {
    const columns = [];

    const dateFrom = new Date(currDateFrom);
    const localDay1 = new Intl.DateTimeFormat('ru-RU', {
        day: 'numeric',
        timeZone: 'Australia/Sydney',
    }).format(dateFrom);
    let day1 = Number(localDay1);

    const dateTo = new Date(currDateTo);
    const localDay2 = new Intl.DateTimeFormat('ru-RU', {
        day: 'numeric',
        timeZone: 'Australia/Sydney',
    }).format(dateTo);
    const day2 = Number(localDay2);

    while (day1 <= day2) {
        columns.push(day1);
        day1++;
    }

    return columns;
};

const formatDate = (d: Date) => dayjs(d, DateFormat.toStringYYY).format('DD.MM.YYYY');

export const downloadExcel = async ({
    supplier,
    dateFrom,
    dateTo,
    data,
}: IOutsourcingSheetCompletedTemplProps) => {
    const workbook = new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet('Лист учёта оказанных услуг');

    // Информация сверху
    sheet.addRow(['Лист учёта оказанных услуг']).font = { bold: true, size: 14 };
    sheet.addRow([]);
    sheet.addRow([
        {
            richText: [
                { text: 'Часы: ', font: { bold: true } },
                {
                    text: `${data.rows.reduce((s, r) => s + r.totalDay + r.totalNight, 0)}`,
                },
            ],
        },
    ]);
    sheet.addRow([
        {
            richText: [
                { text: 'Отчётный период: ', font: { bold: true } },
                { text: `c ${formatDate(dateFrom)} по ${formatDate(dateTo)}` },
            ],
        },
    ]);
    sheet.addRow([
        {
            richText: [{ text: 'Контрагент: ', font: { bold: true } }, { text: `${supplier}` }],
        },
    ]);
    sheet.addRow([]);

    const startRow = sheet.rowCount + 1;
    const dateColumns = getColumns(dateFrom, dateTo);

    // Заголовки таблицы
    const headerRow = sheet.addRow([
        'Подразделение',
        'Направление',
        'ФИО',
        'Вид услуги',
        'Ед. изм',
        ...dateColumns.map((c) => c.toString()), // числа дней
        'Итог',
    ]);
    // Стили заголовка
    headerRow.eachCell((cell) => {
        cell.font = { bold: true };
    });

    // Данные строк
    data.rows.forEach((r) => {
        const rowData = [
            r.division,
            r.direction,
            r.employeeName,
            r.typeWorkName,
            r.unit,
            ...dateColumns.map((dayNum) => {
                const d = r.days.find((v) => v.dayNum === dayNum);
                const total = (d?.day ?? 0) + (d?.night ?? 0);
                const result = !total && !d?.attendance ? 'НН' : total;

                return d ? result : '';
            }),
            r.totalDay + r.totalNight,
        ];
        const bodyRow = sheet.addRow(rowData);

        const startDateColIndex = 6;
        const dateColsCount = dateColumns.length;

        for (let i = 0; i < dateColsCount; i++) {
            const cell = bodyRow.getCell(startDateColIndex + i);
            cell.alignment = { horizontal: 'left' };
        }
    });

    // Итоговая строка
    const totalRow = sheet.addRow([
        'Итого',
        '',
        '',
        '',
        '',
        ...dateColumns.map(() => ''),
        data.rows.reduce((s, r) => s + r.totalDay + r.totalNight, 0),
    ]);
    totalRow.eachCell((cell) => {
        cell.font = { bold: true };
        cell.border = EXCELJS_BORDER;
    });

    // Добавление подписей
    sheet.addRow([]);
    sheet.addRow(['утверждаю Исполнитель:', '', 'утверждаю Заказчик:']);
    sheet.addRow(['_________________________', '', '_________________________']);

    // Автоширина
    sheet.columns.forEach((col) => {
        let maxLength = 0;
        col.eachCell?.((cell) => {
            const len = cell.value?.toString().length || 0;
            if (len > maxLength) maxLength = len;
        });
        col.width = maxLength + 2;
    });

    // Добавление границ только для таблицы
    for (let i = startRow; i < sheet.rowCount - 3; i++) {
        const row = sheet.getRow(i);
        row.eachCell((cell) => {
            cell.border = EXCELJS_BORDER;
        });
    }

    const buffer = await workbook.xlsx.writeBuffer();
    const blob = new Blob([buffer], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    });
    saveAs(
        blob,
        `Отчёт_Лист учёта оказанных услуг_${formatDate(dateFrom)}_${formatDate(dateTo)}.xlsx`,
    );
};
