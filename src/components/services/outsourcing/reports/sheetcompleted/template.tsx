import { Col, Row, Space } from 'antd'
import { IOutsourcingSheetCompletedReportRow } from 'api/outsourcing/types'
import dayjs from 'dayjs'
import { useMemo } from 'react'
import { DateFormat, IOutsourcingSheetCompletedTemplProps } from 'types'

export const SheetCompletesTemplate: React.FC<
    IOutsourcingSheetCompletedTemplProps
> = (props: IOutsourcingSheetCompletedTemplProps) => {
    const columns = useMemo(() => {
        const columns = []

        let day1 = new Date(props.dateFrom).getDate()
        const day2 = new Date(props.dateTo).getDate()

        while (day1 <= day2) {
            columns.push(<th style={{ width: '30px' }}>{day1.toString()}</th>)
            day1++
        }

        return columns
    }, [props.dateFrom, props.dateTo])

    return (
        <div className="print-tamplate ">
            <h2>Лист учёта оказанных услуг</h2>
            <div>
                <span>
                    <span className="print-title">Часы:</span>
                    &nbsp;
                    {props.data.reportHeader.hourDay.toString()} /{' '}
                    {props.data.reportHeader.hourNight.toString()}
                </span>
            </div>
            <div>
                <span>
                    <span className="print-title">Отчётный период:</span>
                    &nbsp; c{' '}
                    {dayjs(props.dateFrom, DateFormat.toStringYYY).format(
                        'DD.MM.YYYY'
                    )}
                    по{' '}
                    {dayjs(props.dateTo, DateFormat.toStringYYY).format(
                        'DD.MM.YYYY'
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

            <p style={{ marginBottom: '25px' }} />
            <table className='pagebreak'>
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
                        <th>Итого</th>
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
                                            (v) => v.day === i + 1
                                        )
                                        console.log(index, d)
                                        return d ? (
                                            <td className="td_center">
                                                {d?.day.toString()}/
                                                {d?.night.toString()}
                                            </td>
                                        ) : (
                                            <td></td>
                                        )
                                    })}
                                    <td className="td_center">
                                        {r.totalDay}/{r.totalNight}
                                    </td>
                                </tr>
                            )
                        }
                    )}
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
                                            (v) => v.day === i + 1
                                        )
                                        return d ? (
                                            <td className="td_center">
                                                {d?.day.toString()}/
                                                {d?.night.toString()}
                                            </td>
                                        ) : (
                                            <td></td>
                                        )
                                    })}
                                    <td className="td_center">
                                        {r.totalDay}/{r.totalNight}
                                    </td>
                                </tr>
                            )
                        }
                    )}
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
                                            (v) => v.day === i + 1
                                        )
                                        console.log(index, d)
                                        return d ? (
                                            <td className="td_center">
                                                {d?.day.toString()}/
                                                {d?.night.toString()}
                                            </td>
                                        ) : (
                                            <td></td>
                                        )
                                    })}
                                    <td className="td_center">
                                        {r.totalDay}/{r.totalNight}
                                    </td>
                                </tr>
                            )
                        }
                    )}
                </tbody>
            </table>
            <div className="print-title print-right">
                <span>
                    ИТОГО: {props.data.reportHeader.hourDay.toString()} /{' '}
                    {props.data.reportHeader.hourNight.toString()}
                </span>
            </div>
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
                ></span>
                <span
                    style={{
                        width: '165px',
                        borderBottom: '1px solid black',
                    }}
                ></span>
            </span>
        </div>
    )
}
