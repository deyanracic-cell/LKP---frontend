import { FC, Fragment } from "react"
import dayjs from "dayjs"
import { DateFormat, IAvailableStores, IOutsourcingState } from "types"
import { IApplicationsData } from "./index"
import {
    getDynamicBodyColumns,
    getDynamicHeaderColumns,
    getStoresName,
} from "./utils"
import "./styles.css"

interface IApplicationReportTemplateProps {
    supplier: string
    data: IApplicationsData
    stateOutsourcing: IOutsourcingState
    stores: IAvailableStores[]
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

    const dynamicHeaderColumns = getDynamicHeaderColumns(
        stateOutsourcing.applicationEmpoyees,
        startDate,
        endDate
    )
    const dynamicBodyColumns = getDynamicBodyColumns(
        tableData,
        startDate,
        endDate,
        stateOutsourcing.applicationEmployeesByDate
    )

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
                            {dynamicHeaderColumns.map((col) => (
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
                        {dynamicBodyColumns.map((row) => (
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
