import ExcelJS from "exceljs"
import { saveAs } from "file-saver"
import dayjs from "dayjs"
import {
    IOutsourcingSheetWorkRaitingReportRow,
    IOutsourcingWorkRaitingData,
} from "api/outsourcing/types"
import { EXCELJS_BORDER } from "const/constants"
import { generateData } from "./utils/utils"

const getDynamicColumns = (
    currDateFrom: Date,
    currDateTo: Date,
    rows: IOutsourcingSheetWorkRaitingReportRow[]
) => {
    const start = dayjs(currDateFrom)
    const end = dayjs(currDateTo)
    const dynamicColumns = []

    for (
        let currentDate = start;
        currentDate.isBefore(end) || currentDate.isSame(end);
        currentDate = currentDate.add(1, "day")
    ) {
        const currentFormatted = currentDate.format("DD.MM.YY")
        const shopsForDate = new Set<string>()
        let hasShopName = false

        rows.forEach((row) => {
            row.days.forEach((day) => {
                if (dayjs(day.date).format("DD.MM.YY") === currentFormatted) {
                    shopsForDate.add(day.shopName)
                    hasShopName = true
                }
            })
        })

        shopsForDate.forEach((shopName) => {
            dynamicColumns.push({ date: currentFormatted, shopName })
        })

        if (hasShopName) {
            dynamicColumns.push({
                date: currentFormatted,
                shopName: "ср. оценка",
                isAverage: true,
            })
        }
    }

    return dynamicColumns
}

const formatDate = (date: Date) => dayjs(date).format("DD.MM.YYYY")

const getMaxLineCount = (cells: string[]) =>
    Math.max(...cells.map((text) => (text.match(/\n/g)?.length || 0) + 1))

export const downloadExcel = async ({
    supplier,
    dateFrom,
    dateTo,
    rows,
}: IOutsourcingWorkRaitingData) => {
    const workbook = new ExcelJS.Workbook()
    const sheet = workbook.addWorksheet("Оценка качества работ")

    // Информация сверху
    sheet.addRow(["Оценка качества работ"]).font = { bold: true, size: 14 }
    sheet.addRow([])
    sheet.addRow([
        {
            richText: [
                { text: "Отчётный период: ", font: { bold: true } },
                { text: `c ${formatDate(dateFrom)} по ${formatDate(dateTo)}` },
            ],
        },
    ])
    sheet.addRow([
        {
            richText: [
                { text: "Контрагент: ", font: { bold: true } },
                { text: supplier },
            ],
        },
    ])
    sheet.addRow([])

    // Заголовки таблицы
    const dynamicColumns = getDynamicColumns(dateFrom, dateTo, rows)
    const dynamicHeaderCells = dynamicColumns.map(
        (col) => `${col.date} \n ${col.shopName}`
    )

    const headerRow = sheet.addRow([
        "№",
        "Сотрудник",
        "Вид работы",
        ...dynamicHeaderCells,
        "Итого ср. оценка",
    ])

    headerRow.eachCell((cell, colNumber) => {
        cell.font = { bold: true }
        cell.border = EXCELJS_BORDER

        const isDynamic = colNumber >= 4
        cell.alignment = {
            vertical: "middle",
            horizontal: isDynamic ? "center" : "left",
            wrapText: isDynamic,
        }
    })

    headerRow.height = getMaxLineCount(dynamicHeaderCells) * 15

    // Данные
    const dataBody = generateData(rows, dynamicColumns)

    dataBody.forEach((row) => {
        const rowData = [
            row.index,
            row.employeeName,
            row.typeWorkName,
            ...dynamicColumns.map(({ date, shopName }) => {
                const key = `${date}-${shopName}`
                return row[key] ? String(row[key]) : ""
            }),
            row.totalAverage,
        ]

        const dataRow = sheet.addRow(rowData)

        dataRow.eachCell((cell, colNumber) => {
            if (colNumber >= 4) {
                cell.alignment = { horizontal: "center" }
            }
            cell.border = EXCELJS_BORDER
        })
    })

    // Добавление подписей
    sheet.addRow([])
    sheet.addRow(["", "утверждаю Исполнитель:", "", "утверждаю Заказчик:"])
    sheet.addRow([
        "",
        "_________________________",
        "",
        "_________________________",
    ])

    // Автоширина
    sheet.columns.forEach((col, index) => {
        if (index === 0) {
            col.width = 5
        } else if (index >= 3 && index < 3 + dynamicHeaderCells.length) {
            col.width = 15
        } else {
            let maxLength = 0
            col.eachCell?.((cell) => {
                const len = cell.value?.toString().length || 0
                if (len > maxLength) maxLength = len
            })
            col.width = maxLength + 2
        }
    })

    const buffer = await workbook.xlsx.writeBuffer()
    const blob = new Blob([buffer], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    })
    saveAs(
        blob,
        `Отчёт_Оценка качества работ_${formatDate(dateFrom)}_${formatDate(dateTo)}.xlsx`
    )
}
