import { FC, Fragment, useMemo } from 'react';

import { IOutsourcingPlanFactReportRow } from 'api/outsourcing/types';
import { dateToISO } from 'modules/utils';
import { IOutsourcingPlanFactTemplProps } from 'types';

import PlanFactDayBlock from './dayblock';

import './styles.css';

interface PfTitleDay {
    key: string;
    title: string;
}

export const PlanFactTemplate: FC<IOutsourcingPlanFactTemplProps> = ({
    dateFrom,
    dateTo,
    supplier,
    data,
}) => {
    const columns = useMemo(() => {
        const result = [];

        const day1 = new Date(dateFrom);

        while (day1 <= dateTo) {
            result.push({
                key: `pf_${dateToISO(day1)}`,
                title: day1.toLocaleDateString(),
            } as PfTitleDay);
            day1.setDate(day1.getDate() + 1);
        }
        return result;
    }, [dateFrom, dateTo]);

    return (
        <div className="print-tamplate">
            <h2>Расхождение план-факт</h2>
            <div>
                <span>
                    <span className="print-title">Отчётный период:</span>
                    &nbsp; c &nbsp;
                    {dateFrom.toLocaleDateString()} по {dateTo.toLocaleDateString()}
                </span>
            </div>

            <div>
                <span>
                    <span className="print-title">Контрагент:</span>
                    &nbsp;
                    {supplier}
                </span>
            </div>

            <p style={{ marginBottom: '25px' }} />

            <div className="PlanFactTemplate__wrapper" style={{ overflow: 'auto' }}>
                <table className="PlanFactTemplate__table">
                    <thead>
                        <tr>
                            <th rowSpan={2} style={{ minWidth: '250px' }}>
                                ГМ
                            </th>
                            {columns.map((d: PfTitleDay) => {
                                return (
                                    <th key={`t1_${d.key}`} colSpan={5}>
                                        {d.title}
                                    </th>
                                );
                            })}
                            <th colSpan={5}>ИТОГО</th>
                        </tr>
                        <tr>
                            {columns.map((d: PfTitleDay) => {
                                return <PlanFactDayBlock key={`t2_${d.key}`} isHead />;
                            })}

                            <PlanFactDayBlock isHead />
                        </tr>
                    </thead>
                    <tbody>
                        {data.rows?.map((r: IOutsourcingPlanFactReportRow, index) => {
                            let i = 0;
                            return (
                                <tr key={`t_${index.toString()}`}>
                                    <td>{r.store}</td>

                                    {columns.map((day: PfTitleDay) => {
                                        i++;
                                        const d = r.days.find(
                                            (v) => `pf_${v.date}` === String(day.key),
                                        );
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
                                        );
                                    })}

                                    <PlanFactDayBlock
                                        isHead={false}
                                        employeePlan={r.storeEmpPlan}
                                        employeeFact={r.storeEmpFact}
                                        hoursPlan={r.storeHoursPlan}
                                        hoursFact={r.storeHoursFact}
                                    />
                                </tr>
                            );
                        })}
                    </tbody>
                    <tfoot style={{ fontWeight: 'bold' }}>
                        <tr>
                            <td>ИТОГО</td>
                            {columns.map((day: PfTitleDay) => {
                                const totalDay = data.reportHeader.totalDays?.find(
                                    (v) => `pf_${v.date}` === String(day.key),
                                );

                                return (
                                    <Fragment key={`total_${day.key}`}>
                                        <PlanFactDayBlock
                                            isHead={false}
                                            employeePlan={totalDay?.employeePlan}
                                            employeeFact={totalDay?.employeeFact}
                                            hoursPlan={totalDay?.hoursPlan}
                                            hoursFact={totalDay?.hoursFact}
                                        />
                                    </Fragment>
                                );
                            })}
                        </tr>
                    </tfoot>
                </table>
            </div>
        </div>
    );
};
