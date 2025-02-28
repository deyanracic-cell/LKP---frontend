import {
    IOutsourcingSheetWorkRaitingReportRow,
    IOutsourcingWorkRaitingData,
    OutsourcingSheetWorkRaitingReportDay,
} from "api/outsourcing/types"
import dayjs from "dayjs"
import { useMemo } from "react"
import "./styles.css"

const generateColumns = ({
    dateFrom,
    dateTo,
    rows,
}: IOutsourcingWorkRaitingData) => {
    const start = dayjs(dateFrom)
    const end = dayjs(dateTo)
    const uniqueColumns: {
        date: string
        shopName: string
        isAverage?: boolean
    }[] = []

    for (
        let currentDate = start;
        currentDate.isBefore(end) || currentDate.isSame(end);
        currentDate = currentDate.add(1, "day")
    ) {
        const currentFormatted = currentDate.format("DD.MM.YY")
        let hasShopName = false // флаг, есть ли данные для этой даты

        rows.forEach((row) => {
            row.days.forEach((day: OutsourcingSheetWorkRaitingReportDay) => {
                const dayDate = dayjs(day.date).format("DD.MM.YY")
                if (
                    dayDate === currentFormatted &&
                    !uniqueColumns.some((col) => {
                        return (
                            col.date === dayDate &&
                            col.shopName === day.shopName
                        )
                    })
                ) {
                    uniqueColumns.push({
                        date: dayDate,
                        shopName: day.shopName,
                    })
                    hasShopName = true // нашли данные для shopName
                }
            })
        })

        // добавляем колонку для средней оценки, если есть данные для этой даты
        if (hasShopName) {
            uniqueColumns.push({
                date: currentFormatted,
                shopName: "cр. оценка",
                isAverage: true,
            })
        }
    }

    return uniqueColumns.map((col) => {
        return (
            <th
                key={`${col.date}-${col.shopName}`}
                style={{
                    width: "100px",
                    backgroundColor: col.isAverage ? "#DCDCDC" : "transparent",
                }}
            >
                <div>{col.date}</div>
                <div>{col.shopName}</div>
            </th>
        )
    })
}

export const WorkRatingCompletedTemplatePrint: React.FC<
    IOutsourcingWorkRaitingData
> = (props) => {
    const columns = useMemo(() => {
        return generateColumns({
            dateFrom: props.dateFrom,
            dateTo: props.dateTo,
            rows: props.rows,
        })
    }, [props.dateFrom, props.dateTo, props.rows])
    return (
        <div className="print-tamplate WorkRatingCompletedTemplate">
            <h3 className="WorkRatingCompletedTemplate__title">
                Оценка качества работ
            </h3>
            <div>
                <span className="WorkRatingCompletedTemplate__subtitle">
                    <span className="print-title WorkRatingCompletedTemplate__subtitle_bols">
                        Отчётный период:
                    </span>
                    &nbsp; c &nbsp;
                    {dayjs(props.dateFrom).format("DD.MM.YYYY")}
                    &nbsp; по &nbsp;
                    {dayjs(props.dateTo).format("DD.MM.YYYY")}
                </span>
            </div>

            <div>
                <span className="WorkRatingCompletedTemplate__subtitle">
                    <span className="print-title WorkRatingCompletedTemplate__subtitle_bold">
                        Контрагент:
                    </span>
                    &nbsp;
                    {props.supplier}
                </span>
            </div>

            <table className="pagebreak WorkRatingCompletedTemplate__table">
                <thead>
                    <tr>
                        <th>№ -----</th>
                        <th>Сотрудник</th>
                        <th>Вид работы</th>
                        {columns}
                        <th style={{ backgroundColor: "#D3D3D3" }}>
                            Итого cр. оценка
                        </th>
                    </tr>
                </thead>
                <tbody>
                    {props.rows?.map(
                        (r: IOutsourcingSheetWorkRaitingReportRow, index) => {
                            const allRatings = r.days.map(
                                (day: OutsourcingSheetWorkRaitingReportDay) => {
                                    return day.rating
                                }
                            )
                            const totalAverage =
                                allRatings.length > 0
                                    ? (
                                          allRatings.reduce(
                                              (a: number, b: number) => {
                                                  return a + b
                                              },
                                              0
                                          ) / allRatings.length
                                      ).toFixed(1)
                                    : ""
                            return (
                                <tr key={r.employeeId}>
                                    <td style={{ textAlign: "center" }}>
                                        {index + 1}
                                    </td>
                                    <td>{r.employeeName}</td>
                                    <td>{r.typeWorkName}</td>
                                    {columns.map((col) => {
                                        const isAverage =
                                            col.props.children[1].props
                                                .children === "cр. оценка"
                                        const currentDate =
                                            col.props.children[0].props.children
                                        if (isAverage) {
                                            // считаем среднюю оценку
                                            const ratings = r.days
                                                .filter((day) => {
                                                    return (
                                                        dayjs(day.date).format(
                                                            "DD.MM.YY"
                                                        ) === currentDate
                                                    )
                                                })
                                                .map((day) => {
                                                    return day.rating
                                                })

                                            const average =
                                                ratings.length > 0
                                                    ? (
                                                          ratings.reduce(
                                                              (
                                                                  a: number,
                                                                  b: number
                                                              ) => {
                                                                  return a + b
                                                              },
                                                              0
                                                          ) / ratings.length
                                                      ).toFixed(1)
                                                    : ""

                                            return (
                                                <td
                                                    key={`${currentDate}-average`}
                                                    className="td_center td_minwidth"
                                                    style={{
                                                        backgroundColor:
                                                            "#DCDCDC",
                                                    }}
                                                >
                                                    {average}
                                                </td>
                                            )
                                        }
                                        // значение по магазину
                                        const matchingDay = r.days.find(
                                            (day) => {
                                                return (
                                                    dayjs(day.date).format(
                                                        "DD.MM.YY"
                                                    ) ===
                                                        col.props.children[0]
                                                            .props.children &&
                                                    day.shopName ===
                                                        col.props.children[1]
                                                            .props.children
                                                )
                                            }
                                        )
                                        return (
                                            <td
                                                key={`${col.props.children[0]}-${col.props.children[1]}-${r.employeeId}`}
                                                className="td_center td_minwidth"
                                            >
                                                {matchingDay
                                                    ? matchingDay.rating
                                                    : ""}
                                            </td>
                                        )
                                    })}
                                    <td
                                        className="td_center td_minwidth"
                                        style={{ backgroundColor: "#D3D3D3" }}
                                    >
                                        {totalAverage}
                                    </td>
                                </tr>
                            )
                        }
                    )}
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
                />
                <span
                    style={{
                        width: "165px",
                        borderBottom: "1px solid black",
                    }}
                />
            </span>
        </div>
    )
}
