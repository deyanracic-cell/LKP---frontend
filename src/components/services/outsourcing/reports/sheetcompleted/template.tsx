/* eslint-disable */

import { IOutsourcingSheetCompletedReportRow } from "api/outsourcing/types"
import dayjs from "dayjs"
import { useMemo } from "react"
import { DateFormat, IOutsourcingSheetCompletedTemplProps } from "types"

export const SheetCompletedTemplate: React.FC<
    IOutsourcingSheetCompletedTemplProps
> = (props: IOutsourcingSheetCompletedTemplProps) => {
    const columns = useMemo(() => {
        const columns = []

        let day1 = new Date(props.dateFrom).getDate()
        const day2 = new Date(props.dateTo).getDate()

        while (day1 <= day2) {
            columns.push(<th style={{ width: "30px" }}>{day1.toString()}</th>)
            day1++
        }

        return columns
    }, [props.dateFrom, props.dateTo])

    const totalDays = props.data.rows.reduce(
        (sum: number, row: IOutsourcingSheetCompletedReportRow) =>
            sum + row.totalDay,
        0
    )

    const totalNights = props.data.rows.reduce(
        (sum: number, row: IOutsourcingSheetCompletedReportRow) =>
            sum + row.totalNight,
        0
    )

    return (
        <div className="print-tamplate ">
            <h2>Лист учёта оказанных услуг</h2>
            <div>
                <span>
                    <span className="print-title">Часы:</span>
                    &nbsp;
                    {totalDays + totalNights}
                </span>
            </div>
            <div>
                <span>
                    <span className="print-title">Отчётный период:</span>
                    &nbsp; c &nbsp;
                    {dayjs(props.dateFrom, DateFormat.toStringYYY).format(
                        "DD.MM.YYYY"
                    )}
                    &nbsp; по &nbsp;
                    {dayjs(props.dateTo, DateFormat.toStringYYY).format(
                        "DD.MM.YYYY"
                    )}
                </span>
            </div>

            <div>
                <span>
                    <span className="print-title">Контрагент:</span>
                    &nbsp;
                    {props.supplier}
                </span>
            </div>

            <p style={{ marginBottom: "25px" }} />
            <table className="pagebreak">
                <thead>
                    <tr>
                        <th>Подразделение</th>
                        <th>Направление</th>
                        <th>ФИО</th>
                        <th>Вид услуги</th>
                        <th>Ед. изм</th>
                        {columns.map((elem: JSX.Element) => {
                            return elem
                        })}
                        <th>Итог</th>
                        {/* <th>Итого за ночь</th> */}
                    </tr>
                </thead>
                <tbody>
                    {props.data.rows?.map(
                        (r: IOutsourcingSheetCompletedReportRow, index) => {
                            return (
                                <tr>
                                    <td>{r.division}</td>
                                    <td>{r.direction}</td>
                                    <td>{r.employeeName}</td>
                                    <td>{r.typeWorkName}</td>
                                    <td className="td_center">{r.unit}</td>
                                    {columns.map((day, i) => {
                                        const d = r.days.find(
                                            (v) => v.dayNum === i + 1
                                        )
                                        return d ? (
                                            <td className="td_center  td_minwidth">
                                                {Number(d?.day.toString()) +
                                                    Number(d?.night.toString())}
                                            </td>
                                        ) : (
                                            <td className="td_minwidth"></td>
                                        )
                                    })}
                                    <td className="td_center">
                                        {r.totalDay + r.totalNight}
                                    </td>
                                    {/* <td className="td_center">
                                        {r.totalNight}
                                    </td> */}
                                </tr>
                            )
                        }
                    )}
                    <tr>
                        <td className="td_center" colSpan={columns.length + 5}>
                            Итого
                        </td>
                        {/* <td className="td_center" colSpan={5}>
                            Общее:
                            {totalDays + totalNights}
                        </td> */}
                        <td className="td_center">{totalDays + totalNights}</td>
                        {/* <td className="td_center">{totalNights}</td> */}
                    </tr>
                </tbody>
            </table>
            <p style={{ marginBottom: "25px" }} />
            <span className="print-title wrapper space-around">
                <span>утверждаю Исполнитель:</span>
                <span>утверждаю Заказчик:</span>
            </span>
            <p style={{ marginBottom: "25px" }} />
            <span className="wrapper space-around">
                <span
                    style={{
                        width: "165px",
                        borderBottom: "1px solid black",
                    }}
                ></span>
                <span
                    style={{
                        width: "165px",
                        borderBottom: "1px solid black",
                    }}
                ></span>
            </span>
        </div>
    )
}
