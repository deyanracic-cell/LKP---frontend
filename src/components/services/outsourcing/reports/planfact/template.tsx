/* eslint-disable */

import {
    IOutsourcingPlanFactReportRow,
    OutsourcingPlanFactReportDay,
} from "api/outsourcing/types"
import { dateToISO } from "modules/utils"
import { Fragment, useMemo } from "react"
import { IOutsourcingPlanFactTemplProps } from "types"
import PlanFactDayBlock from "./dayblock"

interface PfTitleDay {
    key: string
    title: string
}

export const PlanFactTemplate: React.FC<IOutsourcingPlanFactTemplProps> = (
    props: IOutsourcingPlanFactTemplProps
) => {
    const columns = useMemo(() => {
        const columns = []

        let day1 = new Date(props.dateFrom)

        while (day1 <= props.dateTo) {
            columns.push({
                key: `pf_${dateToISO(day1)}`,
                title: day1.toLocaleDateString(),
            } as PfTitleDay)
            day1.setDate(day1.getDate() + 1)
        }
        return columns
    }, [props.dateFrom, props.dateTo])

    return (
        <div className="print-tamplate ">
            <h2>Расхождение план-факт</h2>
            <div>
                <span>
                    <span className="print-title">Отчётный период:</span>
                    &nbsp; c &nbsp;
                    {props.dateFrom.toLocaleDateString()} по{" "}
                    {props.dateTo.toLocaleDateString()}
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

            <table>
                <thead>
                    <tr>
                        <th rowSpan={2} style={{ minWidth: "250px" }}>
                            ГМ
                        </th>
                        {columns.map((d: PfTitleDay) => {
                            return (
                                <th key={`t1_${d.key}`} colSpan={5}>
                                    {d.title}
                                </th>
                            )
                        })}
                        <th colSpan={5}>ИТОГО</th>
                    </tr>
                    <tr>
                        {columns.map((d: PfTitleDay) => {
                            return (
                                <PlanFactDayBlock
                                    key={`t2_${d.key}`}
                                    isHead={true}
                                />
                            )
                        })}

                        <PlanFactDayBlock isHead={true} />
                    </tr>
                </thead>
                <tbody>
                    {props.data.rows?.map(
                        (r: IOutsourcingPlanFactReportRow, index) => {
                            let i = 0
                            return (
                                <tr key={`t_${index.toString()}`}>
                                    <td>{r.store}</td>

                                    {columns.map((day: PfTitleDay) => {
                                        i++
                                        const d = r.days.find(
                                            (v) =>
                                                `pf_${v.date}` ===
                                                String(day.key)
                                        )
                                        return d ? (
                                            <PlanFactDayBlock
                                                key={`d_${i.toString()}`}
                                                isHead={false}
                                                employeePlan={d?.employeePlan}
                                                employeeFact={d?.employeeFact}
                                                hoursPlan={d?.hoursPlan}
                                                hoursFact={d?.hoursFact}
                                            />
                                        ) : (
                                            <PlanFactDayBlock
                                                key={`d_${i.toString()}`}
                                                isHead={false}
                                            />
                                        )
                                    })}

                                    <PlanFactDayBlock
                                        isHead={false}
                                        employeePlan={r.storeEmpPlan}
                                        employeeFact={r.storeEmpFact}
                                        hoursPlan={r.storeHoursPlan}
                                        hoursFact={r.storeHoursFact}
                                    />
                                </tr>
                            )
                        }
                    )}
                </tbody>
                <tfoot style={{ fontWeight: "bold" }}>
                    <tr>
                        <td>ИТОГО</td>
                        {columns.map((day: PfTitleDay) => {
                            const total_day =
                                props.data.reportHeader.totalDays?.find(
                                    (v) => `pf_${v.date}` === String(day.key)
                                )

                            return (
                                <Fragment key={`total_${day.key}`}>
                                    <PlanFactDayBlock
                                        isHead={false}
                                        employeePlan={total_day?.employeePlan}
                                        employeeFact={total_day?.employeeFact}
                                        hoursPlan={total_day?.hoursPlan}
                                        hoursFact={total_day?.hoursFact}
                                    />
                                </Fragment>
                            )
                        })}
                    </tr>
                </tfoot>
            </table>
        </div>
    )
}
