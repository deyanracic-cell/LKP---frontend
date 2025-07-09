import { ColumnsType } from "antd/es/table"
import {
    IOutsourcingSheetWorkRaitingReportRow,
    IOutsourcingWorkRaitingData,
} from "api/outsourcing/types"
import dayjs from "dayjs"

type TableRowType = {
    key: string
    employeeName: string
    typeWorkName: string
    [key: string]: number | React.ReactNode
}
type DynamicColumnsType = {
    date: string
    shopName: string
    isAverage?: boolean
}
export const generateColumnsAndDynamicColumns = ({
    dateFrom,
    dateTo,
    rows,
    isPrint,
}: IOutsourcingWorkRaitingData) => {
    const start = dayjs(dateFrom)
    const end = dayjs(dateTo)
    const columns: ColumnsType<TableRowType> = [
        {
            title: "№",
            dataIndex: "index",
            width: 30,
            fixed: !isPrint && "left",
        },
        {
            title: (
                <p className="WorkRatingCompletedTemplate__tableHeaderTitle">
                    Сотрудник
                </p>
            ),
            dataIndex: "employeeName",
            width: 150,
            fixed: !isPrint && "left",
        },
        {
            title: (
                <p className="WorkRatingCompletedTemplate__tableHeaderTitle">
                    Вид работы
                </p>
            ),
            dataIndex: "typeWorkName",
            width: 150,
            fixed: !isPrint && "left",
        },
    ]

    const dynamicColumns: {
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
        let hasShopName = false
        const shopsForDate = new Set<string>()
        rows.forEach((row) => {
            row.days.forEach((day) => {
                if (dayjs(day.date).format("DD.MM.YY") === currentFormatted) {
                    shopsForDate.add(day.shopName)
                    hasShopName = true
                }
            })
        })

        shopsForDate.forEach((shopName) => {
            dynamicColumns.push({ date: currentFormatted, shopName })
        })
        if (hasShopName) {
            dynamicColumns.push({
                date: currentFormatted,
                shopName: "ср. оценка",
                isAverage: true,
            })
        }
    }

    dynamicColumns.forEach((col) => {
        columns.push({
            title: (
                <div>
                    <p className="WorkRatingCompletedTemplate__tableHeaderTitle">
                        {col.date}
                    </p>
                    <p className="WorkRatingCompletedTemplate__tableHeaderTitle">
                        {col.shopName}
                    </p>
                </div>
            ),
            dataIndex: `${col.date}-${col.shopName}`,
            width: 100,
            align: "center",
            render: (value) => {
                return value
            },
            onCell: () => {
                return {
                    style: col.isAverage
                        ? {
                              backgroundColor: "rgb(231 231 231)",
                          }
                        : undefined,
                }
            },
        })
    })

    columns.push({
        title: (
            <p className="WorkRatingCompletedTemplate__tableHeaderTitle">
                Итого ср. оценка
            </p>
        ),
        dataIndex: "totalAverage",
        width: 65,
        align: "center",
        fixed: !isPrint && "right",
        onCell: () => {
            return {
                style: {
                    backgroundColor: "rgb(218 218 218)",
                },
            }
        },
    })

    return { columns, dynamicColumns }
}
export const generateData = (
    rows: IOutsourcingSheetWorkRaitingReportRow[],
    dynamicColumns: DynamicColumnsType[]
) => {
    return rows.map((row, index) => {
        const rowData: TableRowType = {
            key: row.employeeId + row.typeWorkId, // получаем уникальный key
            index: index + 1,
            employeeName: row.employeeName,
            typeWorkName: row.typeWorkName,
        }

        dynamicColumns.forEach((col) => {
            const dayRatings = row.days.filter((day) => {
                return dayjs(day.date).format("DD.MM.YY") === col.date
            })

            if (col.isAverage) {
                // средняя оценка по всем магазинам за этот день
                const averageRating = dayRatings.length
                    ? (
                          dayRatings.reduce((sum, day) => {
                              return sum + day.rating
                          }, 0) / dayRatings.length
                      ).toFixed(1)
                    : ""

                rowData[`${col.date}-${col.shopName}`] = averageRating
            } else {
                // оценка конкретного магазина
                const currentDay = dayRatings.find((day) => {
                    return day.shopName === col.shopName
                })
                rowData[`${col.date}-${col.shopName}`] =
                    currentDay?.rating ?? ""
            }
        })

        // общая средняя оценка по всем дням и всем магазинам
        const allRatings = row.days.map((day) => {
            return day.rating
        })
        rowData.totalAverage = allRatings.length
            ? (
                  allRatings.reduce((a, b) => {
                      return a + b
                  }, 0) / allRatings.length
              ).toFixed(1)
            : ""

        return rowData
    })
}
