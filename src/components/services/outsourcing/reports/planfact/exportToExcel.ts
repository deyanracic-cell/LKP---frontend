import ExcelJS from "exceljs"
import { saveAs } from "file-saver"
import dayjs from "dayjs"
import { IOutsourcingPlanFactTemplProps } from "types"
import { dateToISO } from "modules/utils"
import { EXCELJS_BORDER } from "const/constants"

const getColumns = (currDateFrom: Date, currDateTo: Date) => {
    const columns = []
    const day = new Date(currDateFrom)

    while (day <= currDateTo) {
        columns.push({
            key: `pf_${dateToISO(day)}`,
            title: day.toLocaleDateString(),
        })
        day.setDate(day.getDate() + 1)
    }

    return columns
}

const formatDate = (d: Date) => dayjs(d).format("DD.MM.YYYY")

export const downloadExcel = async ({
    supplier,
    dateFrom,
    dateTo,
    data,
}: IOutsourcingPlanFactTemplProps) => {
    const workbook = new ExcelJS.Workbook()
    const sheet = workbook.addWorksheet("Расхождение план-факт")

    // Информация сверху
    sheet.addRow(["Расхождение план-факт"]).font = { bold: true, size: 14 }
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
                { text: `${supplier}` },
            ],
        },
    ])
    sheet.addRow([])

    const columns = getColumns(dateFrom, dateTo)

    // Шапка таблицы (две строки)
    const headerRow1 = []
    const headerRow2 = []

    headerRow1.push("ГМ")
    headerRow2.push("")

    columns.forEach((date) => {
        headerRow1.push(date.title, "", "", "", "")
        headerRow2.push(
            "План, чел",
            "Факт, чел",
            "План, час",
            "Факт, час",
            "% обес-ти"
        )
    })

    headerRow1.push("ИТОГО", "", "", "", "")
    headerRow2.push(
        "План, чел",
        "Факт, чел",
        "План, час",
        "Факт, час",
        "% обес-ти"
    )

    const excelHeaderRow1 = sheet.addRow(headerRow1)
    excelHeaderRow1.eachCell((cell) => {
        cell.font = { bold: true }
        cell.alignment = { horizontal: "center", vertical: "middle" }
        cell.border = EXCELJS_BORDER
    })

    const excelHeaderRow2 = sheet.addRow(headerRow2)
    excelHeaderRow2.eachCell((cell) => {
        cell.font = { bold: true }
        cell.alignment = { horizontal: "center" }
        cell.border = EXCELJS_BORDER
    })

    // Объединяем ячейки
    sheet.mergeCells(6, 1, 7, 1)
    columns.forEach((_, i) => {
        const startCol = 2 + i * 5
        const endCol = startCol + 4
        sheet.mergeCells(6, startCol, 6, endCol)
    })
    const cellTotalStart = 2 + columns.length * 5
    sheet.mergeCells(6, cellTotalStart, 6, cellTotalStart + 4)

    // Данные
    data.rows.forEach((r) => {
        const rowData = []
        rowData.push(r.store)

        columns.forEach((day) => {
            const d = r.days.find((v) => `pf_${v.date}` === day.key)
            if (d) {
                rowData.push(
                    String(d.employeePlan) ?? "",
                    String(d.employeeFact) ?? "",
                    String(d.hoursPlan) ?? "",
                    String(d.hoursFact) ?? "",
                    d.hoursPlan && d.hoursFact
                        ? `${(100 * (Number(d.hoursFact) / Number(d.hoursPlan))).toFixed(2)}%`
                        : "0%"
                )
            } else {
                rowData.push("", "", "", "", "0%")
            }
        })

        // Итого
        rowData.push(
            String(r.storeEmpPlan) ?? "",
            String(r.storeEmpFact) ?? "",
            String(r.storeHoursPlan) ?? "",
            String(r.storeHoursFact) ?? "",
            r.storeHoursPlan && r.storeHoursFact
                ? `${(100 * (Number(r.storeHoursFact) / Number(r.storeHoursPlan))).toFixed(2)}%`
                : "0%"
        )

        const dataRow = sheet.addRow(rowData)

        dataRow.eachCell((cell) => {
            cell.border = EXCELJS_BORDER
            cell.alignment = { horizontal: "center" }
        })
    })

    // Итоговая строка
    const totalRowData = []
    totalRowData.push("ИТОГО")

    columns.forEach((day) => {
        const totalDay = data.reportHeader.totalDays?.find(
            (v) => `pf_${v.date}` === day.key
        )
        if (totalDay) {
            totalRowData.push(
                String(totalDay.employeePlan) ?? "",
                String(totalDay.employeeFact) ?? "",
                String(totalDay.hoursPlan) ?? "",
                String(totalDay.hoursFact) ?? "",
                totalDay.hoursPlan && totalDay.hoursFact
                    ? `${(100 * (Number(totalDay.hoursFact) / Number(totalDay.hoursPlan))).toFixed(2)}%`
                    : "0%"
            )
        } else {
            totalRowData.push("", "", "", "", "0%")
        }
    })

    const totalRow = sheet.addRow(totalRowData)
    totalRow.eachCell((cell) => {
        cell.font = { bold: true }
        cell.border = EXCELJS_BORDER
        cell.alignment = { horizontal: "center" }
    })

    // Автоширина столбцов
    sheet.columns.forEach((currColumn) => {
        let maxLength = 0
        currColumn.eachCell?.({ includeEmpty: true }, (cell) => {
            const cellValue = cell.value
            if (cellValue && typeof cellValue === "string") {
                maxLength = Math.max(maxLength, cellValue.length)
            }
        })
        currColumn.width = maxLength + 2
    })

    const buffer = await workbook.xlsx.writeBuffer()
    const blob = new Blob([buffer], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    })
    saveAs(
        blob,
        `Отчёт_Расхождение план-факт_${formatDate(dateFrom)}_${formatDate(dateTo)}.xlsx`
    )
}
