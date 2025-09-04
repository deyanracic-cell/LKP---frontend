import { FC, useMemo } from 'react';

import { IOutsourcingSheetCompletedReportRow } from 'api/outsourcing/types';
import dayjs from 'dayjs';
import { DateFormat, IOutsourcingSheetCompletedTemplProps } from 'types';

export const SheetCompletedTemplate: FC<IOutsourcingSheetCompletedTemplProps> = ({
    data,
    dateFrom,
    dateTo,
    supplier,
}) => {
    const columns = useMemo(() => {
        const result = [];

        const currDateFrom = new Date(dateFrom);
        const localDay1 = new Intl.DateTimeFormat('ru-RU', {
            day: 'numeric',
            timeZone: 'Australia/Sydney',
        }).format(currDateFrom);
        let day1 = Number(localDay1);

        const currDateTo = new Date(dateTo);
        const localDay2 = new Intl.DateTimeFormat('ru-RU', {
            day: 'numeric',
            timeZone: 'Australia/Sydney',
        }).format(currDateTo);
        const day2 = Number(localDay2);

        while (day1 <= day2) {
            result.push(
                <th key={day1} style={{ width: '30px' }}>
                    {day1.toString()}
                </th>,
            );
            day1++;
        }

        return result;
    }, [dateFrom, dateTo]);

    const totalDays = data.rows.reduce(
        (sum: number, row: IOutsourcingSheetCompletedReportRow) => sum + row.totalDay,
        0,
    );

    const totalNights = data.rows.reduce(
        (sum: number, row: IOutsourcingSheetCompletedReportRow) => sum + row.totalNight,
        0,
    );

    return (
        <div className="print-tamplate">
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
                    {dayjs(dateFrom, DateFormat.toStringYYY).format('DD.MM.YYYY')}
                    &nbsp; по &nbsp;
                    {dayjs(dateTo, DateFormat.toStringYYY).format('DD.MM.YYYY')}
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
            <table className="pagebreak">
                <thead>
                    <tr>
                        <th>Подразделение</th>
                        <th>Направление</th>
                        <th>ФИО</th>
                        <th>Вид услуги</th>
                        <th>Ед. изм</th>
                        {columns.map((elem: JSX.Element) => elem)}
                        <th>Итог</th>
                    </tr>
                </thead>
                <tbody>
                    {data.rows?.map((r: IOutsourcingSheetCompletedReportRow, idx) => {
                        return (
                            // eslint-disable-next-line react/no-array-index-key
                            <tr key={`${r.typeWork}-${r.employee}-${idx}`}>
                                <td>{r.division}</td>
                                <td>{r.direction}</td>
                                <td>{r.employeeName}</td>
                                <td>{r.typeWorkName}</td>
                                <td className="td_center">{r.unit}</td>
                                {columns.map((_, i) => {
                                    const d = r.days.find((v) => v.dayNum === i + 1);
                                    const total = (d?.day ?? 0) + (d?.night ?? 0);

                                    return d ? (
                                        <td
                                            // eslint-disable-next-line react/no-array-index-key
                                            key={`sheet-completed-value-in-day-${total}-${i}`}
                                            className="td_center  td_minwidth"
                                        >
                                            {!total && !d.attendance ? 'НН' : total}
                                        </td>
                                    ) : (
                                        <td
                                            // eslint-disable-next-line react/no-array-index-key
                                            key={`sheet-completed-value-in-day-${total}-${i}`}
                                            className="td_minwidth"
                                        />
                                    );
                                })}
                                <td className="td_center">{r.totalDay + r.totalNight}</td>
                            </tr>
                        );
                    })}
                    <tr>
                        <td className="td_center" colSpan={columns.length + 5}>
                            Итого
                        </td>
                        <td className="td_center">{totalDays + totalNights}</td>
                    </tr>
                </tbody>
            </table>
            <p style={{ marginBottom: '25px' }} />
            <span className="print-title wrapper space-around">
                <span>утверждаю Исполнитель:</span>
                <span>утверждаю Заказчик:</span>
            </span>
            <p style={{ marginBottom: '25px' }} />
            <span className="wrapper space-around">
                <span
                    style={{
                        width: '165px',
                        borderBottom: '1px solid black',
                    }}
                />
                <span
                    style={{
                        width: '165px',
                        borderBottom: '1px solid black',
                    }}
                />
            </span>
        </div>
    );
};
