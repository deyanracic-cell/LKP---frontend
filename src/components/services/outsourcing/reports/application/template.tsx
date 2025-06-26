import { FC, Fragment } from "react"
import dayjs from "dayjs"
import { DateFormat, IAvailableStores, IOutsourcingState } from "types"
import { getWeekDay } from "modules/weeksday"
import { uuidv4 } from "modules/undersupply"
import { IOutsourcingApplications } from "api/outsourcing/types"
import { IApplicationsData } from "./index"
import { filterApplicationsByDateAndTask } from "../../utils"
import "./styles.css"

interface IApplicationReportTemplateProps {
    supplier: string
    data: IApplicationsData
    stateOutsourcing: IOutsourcingState
    stores: IAvailableStores[]
}

interface IDynamicColumn {
    date: string
    weekday: string
    dayTotals: string
}

interface IInfoAboutEmployees {
    id: string
    employee: string
    timeStart: string
    timeEnd: string
}

interface IBodyRow {
    id: string
    shop: string
    direction: string
    typeWork: string
    gender: string
    dynamicColumns: {
        id: string
        totalPlannedCount: number
        totalFactCount: number
        infoAboutEmployees: IInfoAboutEmployees[]
    }[]
}

const getStoresName = (
    storesArr: IAvailableStores[],
    selectedStores: string[]
) => {
    if (!selectedStores || selectedStores?.length === 0) {
        return "Все магазины"
    }

    if (selectedStores?.length > 0) {
        return storesArr
            .filter((store) => selectedStores.includes(store.id))
            .map((storeInfo) => storeInfo.value)
            .join(", ")
    }

    return ""
}

const ApplicationReportTemplate: FC<IApplicationReportTemplateProps> = ({
    supplier,
    data,
    stateOutsourcing,
    stores,
}) => {
    const { period, tableData, stores: selectedStores } = data
    const startDate = dayjs(
        period?.[0] || stateOutsourcing.period.startDate,
        DateFormat.toStringDDDot
    )
    const endDate = dayjs(
        period?.[1] || stateOutsourcing.period.endDate,
        DateFormat.toStringDDDot
    )

    const getDynamicHeaderColumns = (): IDynamicColumn[] => {
        const columns: IDynamicColumn[] = []
        const dailyTotals: Record<
            string,
            { countFact: number; countPlan: number }
        > = {}

        stateOutsourcing.applicationEmpoyees.forEach(({ date, employee }) => {
            if (!dailyTotals[date]) {
                dailyTotals[date] = { countFact: 0, countPlan: 0 }
            }

            if (employee.length > 0) {
                dailyTotals[date].countFact++
            }

            dailyTotals[date].countPlan++
        })

        let current = startDate.clone()
        while (current <= endDate) {
            const key = current.format("YYYY-MM-DD")
            const totals = dailyTotals[key] || { countFact: 0, countPlan: 0 }

            columns.push({
                date: current.format("DD.MM"),
                weekday: getWeekDay(current.isoWeekday()).toUpperCase(),
                dayTotals: `${totals.countPlan}/${totals.countFact}`,
            })

            current = current.add(1, "day")
        }

        return columns
    }

    const getBodyData = (): IBodyRow[] => {
        return tableData.map((entry) => {
            const dynamicColumns: IBodyRow["dynamicColumns"] = []

            let current = startDate.clone()
            while (current <= endDate) {
                const dateKey = current.format("YYYY-MM-DD")
                const cell: IOutsourcingApplications = entry[dateKey]

                const filteredEmployees = filterApplicationsByDateAndTask(
                    entry,
                    cell,
                    stateOutsourcing.applicationEmpoyeesByDate
                )

                let totalPlannedCount = 0
                let totalFactCount = 0
                let infoAboutEmployees: IInfoAboutEmployees[] = []

                if (filteredEmployees.length > 0) {
                    totalPlannedCount = filteredEmployees.reduce(
                        (acc, curr) => acc + curr.countPlan,
                        0
                    )

                    totalFactCount = filteredEmployees.filter(
                        (e) => e.countFact > 0
                    ).length

                    infoAboutEmployees = filteredEmployees.map((e) => ({
                        id: uuidv4(),
                        employee: e.employee,
                        timeStart: e.timeStart,
                        timeEnd: e.timeEnd,
                    }))
                }

                dynamicColumns.push({
                    id: uuidv4(),
                    totalPlannedCount,
                    totalFactCount,
                    infoAboutEmployees,
                })

                current = current.add(1, "day")
            }

            return {
                id: uuidv4(),
                shop: entry.shop || "",
                direction: entry.direction || "",
                typeWork: entry.typeWork || "",
                gender: entry.gender || "",
                dynamicColumns,
            }
        })
    }

    const dynamicColumns = getDynamicHeaderColumns()
    const tableBody = getBodyData()

    return (
        <div>
            <h2>Заявки</h2>
            <div>
                <span className="ApplicationTemplate__subtitle">
                    <span style={{ fontWeight: "bold" }}>Отчётный период:</span>
                    &nbsp; с {startDate.format("DD.MM.YYYY")} по{" "}
                    {endDate.format("DD.MM.YYYY")}
                </span>
            </div>
            <div>
                <span className="ApplicationTemplate__subtitle">
                    <span style={{ fontWeight: "bold" }}>Магазины:</span>
                    &nbsp;{getStoresName(stores, selectedStores)}
                </span>
            </div>
            <div>
                <span className="ApplicationTemplate__subtitle">
                    <span style={{ fontWeight: "bold" }}>Контрагент:</span>
                    &nbsp;{supplier}
                </span>
            </div>

            <div
                className="ApplicationTemplate__wrapper"
                style={{ overflow: "auto" }}
            >
                <table className="ApplicationTemplate__table">
                    <thead>
                        <tr>
                            {[
                                "Магазины",
                                "Направление",
                                "Вид работы",
                                "Пол (м/ж)",
                            ].map((label) => (
                                <th
                                    key={label}
                                    rowSpan={1}
                                    className="ApplicationTemplate__stickyCol ApplicationTemplate__stickyColHead"
                                >
                                    {label}
                                </th>
                            ))}
                            {dynamicColumns.map((col) => (
                                <th
                                    key={`col-date-${col.date}-${col.weekday}`}
                                    style={{ padding: 0, borderLeft: "unset" }}
                                >
                                    <table style={{ width: "100%" }}>
                                        <thead>
                                            <tr>
                                                <th
                                                    style={{
                                                        border: "unset",
                                                        borderBottom:
                                                            "1px solid black",
                                                    }}
                                                >
                                                    {col.date}
                                                </th>
                                            </tr>
                                            <tr>
                                                <th
                                                    style={{
                                                        border: "unset",
                                                        borderBottom:
                                                            "1px solid black",
                                                    }}
                                                >
                                                    {col.weekday}
                                                </th>
                                            </tr>
                                            <tr>
                                                <th style={{ border: "unset" }}>
                                                    {col.dayTotals}
                                                </th>
                                            </tr>
                                        </thead>
                                    </table>
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {tableBody.map((row) => (
                            <Fragment key={`table-body-${row.id}`}>
                                <tr>
                                    {[
                                        row.shop,
                                        row.direction,
                                        row.typeWork,
                                        row.gender,
                                    ].map((value) => (
                                        <td
                                            rowSpan={1}
                                            className="ApplicationTemplate__stickyCol"
                                            style={{
                                                textAlign:
                                                    value === row.gender
                                                        ? "center"
                                                        : "start",
                                            }}
                                        >
                                            {value}
                                        </td>
                                    ))}
                                    {row.dynamicColumns.map((col, idx) => {
                                        return (
                                            <td
                                                key={`body-dynamic-col-employee-${col.id}`}
                                                style={{
                                                    textAlign: "center",
                                                    padding: 0,
                                                    width: "95px",
                                                    minWidth: "95px",
                                                }}
                                                className={`ApplicationTemplate__bodyDynamicColEmployee ${
                                                    idx === 0
                                                        ? "ApplicationTemplate__firstNonStickyCol"
                                                        : ""
                                                }`}
                                            >
                                                {col.totalPlannedCount ||
                                                col.totalFactCount ? (
                                                    <div
                                                        style={{
                                                            display: "flex",
                                                            flexDirection:
                                                                "column",
                                                            justifyContent:
                                                                "space-between",
                                                            height: "100%",
                                                        }}
                                                    >
                                                        <span
                                                            style={{
                                                                display: "flex",
                                                                justifyContent:
                                                                    "center",
                                                                borderBottom:
                                                                    "1px solid black",
                                                                minHeight:
                                                                    "20px",
                                                            }}
                                                        >
                                                            {
                                                                col.totalPlannedCount
                                                            }
                                                            /
                                                            {col.totalFactCount}
                                                        </span>
                                                        <span>
                                                            {col
                                                                .infoAboutEmployees
                                                                ?.length > 0 &&
                                                                col.infoAboutEmployees.map(
                                                                    (
                                                                        infoAboutEmployees,
                                                                        index
                                                                    ) => (
                                                                        <Fragment
                                                                            key={
                                                                                infoAboutEmployees.id
                                                                            }
                                                                        >
                                                                            <div
                                                                                style={{
                                                                                    minHeight:
                                                                                        "20px",
                                                                                    borderBottom:
                                                                                        "1px solid lightGray",
                                                                                }}
                                                                            >
                                                                                {infoAboutEmployees.employee ||
                                                                                    "-"}
                                                                            </div>
                                                                            <div
                                                                                style={{
                                                                                    maxHeight:
                                                                                        "20px",
                                                                                    height: "20px",
                                                                                    borderBottom:
                                                                                        index ===
                                                                                        col
                                                                                            .infoAboutEmployees
                                                                                            .length -
                                                                                            1
                                                                                            ? "unset"
                                                                                            : "1px solid black",
                                                                                }}
                                                                            >
                                                                                {infoAboutEmployees.timeStart &&
                                                                                infoAboutEmployees.timeEnd
                                                                                    ? `${dayjs(infoAboutEmployees.timeStart, "HH:mm:ss").format("HH:mm")} - ${dayjs(infoAboutEmployees.timeEnd, "HH:mm:ss").format("HH:mm")}`
                                                                                    : ""}
                                                                            </div>
                                                                        </Fragment>
                                                                    )
                                                                )}
                                                            {col
                                                                .infoAboutEmployees
                                                                ?.length ===
                                                                0 && (
                                                                <>
                                                                    <span />
                                                                    <span />
                                                                </>
                                                            )}
                                                        </span>
                                                    </div>
                                                ) : (
                                                    ""
                                                )}
                                            </td>
                                        )
                                    })}
                                </tr>
                            </Fragment>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default ApplicationReportTemplate
