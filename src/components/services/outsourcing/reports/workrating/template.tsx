import { IOutsourcingSheetCompletedReportRow, IOutsourcingSheetWorkRaitingReportRow } from 'api/outsourcing/types'
import dayjs from 'dayjs'
import { useMemo } from 'react'
import { DateFormat, IOutsourcingSheetCompletedTemplProps } from 'types'

// export const WorkRatingCompletedTemplate: React.FC<
//     IOutsourcingSheetCompletedTemplProps
// > = (props: IOutsourcingSheetCompletedTemplProps) => {
    export const WorkRatingCompletedTemplate: React.FC<
        any
    > = (props: any) => {
        const columns = useMemo(() => {
            const columns = []

            const response = {
                data: {
                    dateFrom: '2024-07-01T00:00:00+03:00',
                    dateTo: '2024-08-31T00:00:00+03:00',
                    rows: [
                        {
                            employeeName: 'Яковлева Ольга Анатольевна',
                            employeeID: '113060d1-76f6-11ef-815a-005056911f21',
                            typeWorkName: 'Перетаскивание коробок на скорость',
                            typeWorkID: 'd175f6fc-79f5-11ee-8152-005056911f21',
                            days: [
                                {
                                    rating: 4,
                                    date: '2024-10-01T00:00:00+03:00',
                                    shopName:
                                        'Самбери 05(ул. Воронежская, 31, г. Хабаровск)',
                                },
                                {
                                    rating: 5,
                                    date: '2024-10-04T00:00:00+03:00',
                                    shopName:
                                        'Самбери 04(ул. Воронежская, 30, г. Хабаровск)',
                                },
                                {
                                    rating: 4,
                                    date: '2024-10-07T00:00:00+03:00',
                                    shopName:
                                        'Самбери 03(ул. Воронежская, 29, г. Хабаровск)',
                                },
                                {
                                    rating: 2,
                                    date: '2024-10-010T00:00:00+03:00',
                                    shopName:
                                        'Самбери 05(ул. Воронежская, 31, г. Хабаровск)',
                                },
                            ],
                        },
                        {
                            employeeName: 'Яковлева Ольга Анатольевна',
                            employeeID: '113060d1-76f6-11ef-815a-005056911f21',
                            typeWorkName: 'Перетаскивание коробок на скорость',
                            typeWorkID: 'd175f6fc-79f5-11ee-8152-005056911f21',
                            days: [
                                {
                                    rating: 4,
                                    date: '2024-10-01T00:00:00+03:00',
                                    shopName:
                                        'Самбери 05(ул. Воронежская, 31, г. Хабаровск)',
                                },
                                {
                                    rating: 5,
                                    date: '2024-10-05T00:00:00+03:00',
                                    shopName:
                                        'Самбери 05(ул. Воронежская, 31, г. Хабаровск)',
                                },
                                {
                                    rating: 4,
                                    date: '2024-10-07T00:00:00+03:00',
                                    shopName:
                                        'Самбери 05(ул. Воронежская, 31, г. Хабаровск)',
                                },
                                {
                                    rating: 2,
                                    date: '2024-10-010T00:00:00+03:00',
                                    shopName:
                                        'Самбери 05(ул. Воронежская, 31, г. Хабаровск)',
                                },
                            ],
                        },
                    ],
                },
                messages: ['ok'],
                resultCode: 0,
            }

            let day1 = new Date(props.dateFrom).getDate()
            const day2 = new Date(props.dateTo).getDate()

            // while (day1 <= day2) {
            //     columns.push(<th style={{ width: '30px' }}>{day1.toString()}</th>)
            //     day1++
            // }
            while (day1 <= day2) {
                columns.push(
                    <th style={{ width: '30px' }}>
                        <tr>{day1.toString()}</tr>
                        <tr>Ср. оценка</tr>
                    </th>
                )
                day1++
            }

            return columns
        }, [props.dateFrom, props.dateTo])

        return (
            <div className="print-tamplate ">
                <h2>Оценка качества работ</h2>
                <div>
                    <span>
                        <span className="print-title">Отчётный период:</span>
                        &nbsp; c &nbsp;
                        {dayjs(props.dateFrom, DateFormat.toStringYYY).format(
                            'DD.MM.YYYY'
                        )}
                        &nbsp; по &nbsp;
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
                <table className="pagebreak">
                    <thead>
                        <tr>
                            <th>Сотрудник</th>
                            <th>Вид работы</th>
                            {columns.map((elem: JSX.Element) => {
                                return elem
                            })}
                            <th>
                                <tr>Итого</tr>
                                <tr>Ср. оценка</tr>
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {props.data.rows?.map(
                            (
                                r: IOutsourcingSheetWorkRaitingReportRow,
                                index: number
                            ) => {
                                return (
                                    <tr>
                                        <td>ФИО сотрудника</td>
                                        <td>{r.typeWorkName}</td>
                                        {/* <td>{r.typeWorkName}</td> */}
                                        <td className="td_center">
                                            оценка за день
                                        </td>

                                        {columns.map((day, i) => {
                                            // const d = r.days.find(
                                            //     (v) => v.date === i + 1
                                            // )
                                            return (
                                                <td className="td_minwidth"></td>
                                            )
                                            // return d ? (
                                            //     <td className="td_center  td_minwidth">
                                            //         {/* {d?.day.toString()}/
                                            //         {d?.night.toString()} */}
                                            //         оценка в маг
                                            //     </td>
                                            // ) : (
                                            //     <td className="td_minwidth"></td>
                                            // )
                                        })}
                                    </tr>
                                )
                            }
                        )}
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
