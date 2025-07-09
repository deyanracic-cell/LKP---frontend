import ExcelJS from "exceljs"
import { saveAs } from "file-saver"
import dayjs, { Dayjs } from "dayjs"
import { DateFormat, IAvailableStores, IOutsourcingState } from "types"
import { EXCELJS_BORDER } from "const/constants"
import { IApplicationsData } from "./index"
import {
    getDynamicBodyColumns,
    getDynamicHeaderColumns,
    getStoresName,
} from "./utils"

const formatDate = (date: Dayjs) =>
    dayjs(date, DateFormat.toStringDDDot).format("DD.MM.YYYY")

type ExtendedApplicationsData = IApplicationsData & {
    supplier: string
    allStores: IAvailableStores[]
    stateOutsourcing: IOutsourcingState
}

export const downloadExcel = async ({
    period,
    stores: selectedStores,
    tableData,
    supplier,
    allStores,
    stateOutsourcing,
}: ExtendedApplicationsData) => {
    const workbook = new ExcelJS.Workbook()
    const sheet = workbook.addWorksheet("Заявки")
    const startDate = dayjs(period?.[0], DateFormat.toStringDDDot)
    const endDate = dayjs(period?.[1], DateFormat.toStringDDDot)

    // Информация сверху
    sheet.addRow(["Заявки"]).font = { bold: true, size: 14 }
    sheet.addRow([])
    sheet.addRow([
        {
            richText: [
                { text: "Отчётный период: ", font: { bold: true } },
                {
                    text: `c ${formatDate(period?.[0])} по ${formatDate(period?.[1])}`,
                },
            ],
        },
    ])
    sheet.addRow([
        {
            richText: [
                { text: "Магазины: ", font: { bold: true } },
                {
                    text: getStoresName(allStores, selectedStores),
                },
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

    // Шапка таблицы (три строки)
    const dynamicHeaderColumns = getDynamicHeaderColumns(
        stateOutsourcing.applicationEmpoyees,
        startDate,
        endDate
    )
    const headerRowArr1 = [
        "Магазины",
        "Направление",
        "Вид работы",
        "Пол (м/ж)",
        ...dynamicHeaderColumns.map((col) => col.date),
    ]
    const headerRowArr2 = [
        "",
        "",
        "",
        "",
        ...dynamicHeaderColumns.map((col) => col.weekday),
    ]
    const headerRowArr3 = [
        "",
        "",
        "",
        "",
        ...dynamicHeaderColumns.map((col) => col.dayTotals),
    ]

    const headerRow1 = sheet.addRow(headerRowArr1)
    headerRow1.eachCell((cell) => {
        cell.font = { bold: true }
        cell.alignment = { horizontal: "center", vertical: "middle" }
        cell.border = EXCELJS_BORDER
    })

    const headerRow2 = sheet.addRow(headerRowArr2)
    headerRow2.eachCell((cell) => {
        cell.font = { bold: true }
        cell.alignment = { horizontal: "center" }
        cell.border = EXCELJS_BORDER
    })

    const headerRow3 = sheet.addRow(headerRowArr3)
    headerRow3.eachCell((cell) => {
        cell.font = { bold: true }
        cell.alignment = { horizontal: "center" }
        cell.border = EXCELJS_BORDER
    })

    Array.from({ length: 4 }).forEach((_, idx) => {
        const columnIndex = idx + 1
        sheet.mergeCells(7, columnIndex, 9, columnIndex)
    })

    // Данные таблицы
    const dynamicBodyColumns = getDynamicBodyColumns(
        tableData,
        startDate,
        endDate,
        stateOutsourcing.applicationEmployeesByDate
    )
    dynamicBodyColumns.forEach((row) => {
        const excelRow: (string | number)[] = [
            row.shop,
            row.direction,
            row.typeWork,
            row.gender,
        ]

        row.dynamicColumns.forEach((col) => {
            const plannedFact = `${col.totalPlannedCount}/${col.totalFactCount}`

            const employeesText = col.infoAboutEmployees
                .map((e) => {
                    const timeStart = dayjs(e.timeStart, "HH:mm:ss").format(
                        "HH:mm"
                    )
                    const timeEnd = dayjs(e.timeEnd, "HH:mm:ss").format("HH:mm")
                    const time =
                        e.timeStart && e.timeEnd
                            ? `${timeStart} - ${timeEnd}`
                            : ""
                    return `${e.employee || "—"}${time ? `\n${time}` : ""}`
                })
                .join("\n___________________\n")

            const cellText =
                col.totalPlannedCount || col.totalFactCount
                    ? `${plannedFact}\n___________________\n${employeesText}`
                    : ""

            excelRow.push(cellText)
        })

        const addedRow = sheet.addRow(excelRow)

        addedRow.eachCell((cell) => {
            cell.alignment = {
                wrapText: true,
                vertical: "top",
                horizontal: "center",
            }
            cell.border = EXCELJS_BORDER
        })
        addedRow.height = row.dynamicColumns.length * 5
    })

    // Автоширина
    sheet.columns.forEach((col) => {
        let maxLen = 0
        col.eachCell?.((cell) => {
            const len = cell.value?.toString().length ?? 0
            if (len > maxLen) maxLen = len
        })
        col.width = Math.min(maxLen + 2, 20)
    })

    const buffer = await workbook.xlsx.writeBuffer()
    const blob = new Blob([buffer], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    })
    saveAs(
        blob,
        `Отчёт_Заявки_${formatDate(period?.[0])}_${formatDate(period?.[1])}.xlsx`
    )
}
