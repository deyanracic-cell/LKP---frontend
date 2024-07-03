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
            <Row>
                <Col className="print-title">Часы:</Col>
                <Col>
                    <div style={{ marginLeft: '5px' }}>
                        {props.data.reportHeader.hourDay.toString()} /{' '}
                        {props.data.reportHeader.hourNight.toString()}
                    </div>
                </Col>
            </Row>
            <Row>
                <Col className="print-title">Отчётный период: </Col>
                <Col>
                    <div style={{ marginLeft: '5px' }}>
                        c{' '}
                        {dayjs(props.dateFrom, DateFormat.toStringYYY).format(
                            'DD.MM.YYYY'
                        )}
                        {'    '}
                        по{' '}
                        {dayjs(props.dateTo, DateFormat.toStringYYY).format(
                            'DD.MM.YYYY'
                        )}
                    </div>
                </Col>
            </Row>
            <Row>
                <Col className="print-title">Контрагент:</Col>
                <Col>
                    <div style={{ marginLeft: '5px' }}>{props.supplier}</div>
                </Col>
            </Row>
            <br />
            <table>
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
                </tbody>
            </table>
            <div className="print-title print-right">
                <Row>
                    <Col>ИТОГО:</Col>
                    <Col>
                        {' '}
                        <div style={{ marginLeft: '5px' }}>
                            {props.data.reportHeader.hourDay.toString()} /{' '}
                            {props.data.reportHeader.hourNight.toString()}
                        </div>
                    </Col>
                </Row>
            </div>
            <br />
            <Row justify={'space-around'}>
                <Col>
                    <div className="print-title">утверждаю Исполнитель:</div>
                </Col>
                <Col>
                    <div className="print-title"> утверждаю Заказчик:</div>
                </Col>
            </Row>
            <br />
            <Row justify={'space-around'}>
                <Col>
                    <div style={{width: '170px', borderBottom:'1px solid black'}}>
                    </div>
                </Col>
                <Col>
                <div style={{width: '170px', borderBottom:'1px solid black'}}>
                </div>
                </Col>
            </Row>
        </div>
    )
}
