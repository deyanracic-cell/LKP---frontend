// /* eslint-disable */

// eslint-disable-next-line import/no-extraneous-dependencies
import { BarChart, Bar, XAxis, YAxis, Cell, Tooltip } from "recharts"
import React, { useMemo, useState } from "react"
import { Select } from "antd"
import "./styles.css"
import { ReactComponent as BtnArrowIcon } from "../../../icons/btn-arrow-icon.svg"
import { ReactComponent as TooltipBg } from "../../../icons/bar-tooltip-bg.svg"

const { Option } = Select

// моковые данные
const mockData = [
    { month: "янв", turnover: 200000, year: "2022", id: 1 },
    { month: "фев", turnover: 300000, year: "2022", id: 2 },
    { month: "мар", turnover: 425539, year: "2022", id: 3 },
    { month: "апр", turnover: 250000, year: "2022", id: 4 },
    { month: "май", turnover: 200000, year: "2022", id: 5 },
    { month: "июн", turnover: 150000, year: "2022", id: 6 },
    { month: "июл", turnover: 50000, year: "2022", id: 7 },
    { month: "авг", turnover: 100000, year: "2022", id: 8 },
    { month: "сен", turnover: 300000, year: "2022", id: 9 },
    { month: "окт", turnover: 200000, year: "2022", id: 10 },
    { month: "ноя", turnover: 150000, year: "2022", id: 11 },
    { month: "дек", turnover: 500000, year: "2022", id: 12 },
    { month: "янв", turnover: 200000, year: "2023", id: 13 },
    { month: "фев", turnover: 350000, year: "2023", id: 14 },
    { month: "мар", turnover: 500000, year: "2023", id: 15 },
    { month: "апр", turnover: 300000, year: "2023", id: 16 },
    { month: "май", turnover: 250000, year: "2023", id: 17 },
    { month: "июн", turnover: 200000, year: "2023", id: 18 },
    { month: "июл", turnover: 150000, year: "2023", id: 19 },
    { month: "авг", turnover: 150000, year: "2023", id: 20 },
    { month: "сен", turnover: 400000, year: "2023", id: 21 },
    { month: "окт", turnover: 300000, year: "2023", id: 22 },
    { month: "ноя", turnover: 200000, year: "2023", id: 23 },
    { month: "дек", turnover: 600000, year: "2023", id: 24 },
    { month: "янв", turnover: 200000, year: "2024", id: 25 },
    { month: "фев", turnover: 400000, year: "2024", id: 26 },
    { month: "мар", turnover: 525000, year: "2024", id: 27 },
    { month: "апр", turnover: 350000, year: "2024", id: 28 },
    { month: "май", turnover: 300000, year: "2024", id: 29 },
    { month: "июн", turnover: 250000, year: "2024", id: 30 },
    { month: "июл", turnover: 150000, year: "2024", id: 31 },
    { month: "авг", turnover: 200000, year: "2024", id: 32 },
    { month: "сен", turnover: 450000, year: "2024", id: 33 },
    { month: "окт", turnover: 350000, year: "2024", id: 34 },
    { month: "ноя", turnover: 300000, year: "2024", id: 35 },
    { month: "дек", turnover: 700000, year: "2024", id: 36 },
]

// форматирование значений для оси Y
const formatYAxisTicks = (value: number): string => {
    if (value >= 1_000_000) {
        const millions = Math.floor(value / 1_000_000)
        const thousands = Math.floor((value % 1_000_000) / 1_000)

        return `${millions} млн. ${thousands > 0 ? `${thousands} тыс.` : ""}`
    } else if (value >= 1000) {
        return `${value / 1_000} тыс.`
    }
    return `${value} руб.`
}

// расчет значений оси Y
const calculateYAxisTicks = (maxValue: number): number[] => {
    if (maxValue <= 100_000) {
        return [1_000, 50_000, 100_000]
    } else if (maxValue <= 1_000_000) {
        return [100_000, 500_000, 1_000_000]
    } else if (maxValue <= 4_000_000) {
        return [500_000, 2_000_000, 4_000_000]
    } else if (maxValue <= 10_000_000) {
        return [1_000_000, 2_000_000, 10_000_000]
    } else if (maxValue <= 20_000_000) {
        return [5_000_000, 10_000_000, 20_000_000]
    }
    const step1 = Math.ceil(maxValue * 0.2)
    const step2 = Math.ceil(maxValue * 0.5)
    const step3 = maxValue
    return [step1, step2, step3]
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const CustomBarShapre = (props: any) => {
    // eslint-disable-next-line react/destructuring-assignment
    const { x, y, width, height, fill } = props
    return (
        <rect
            x={x}
            y={y}
            width={width}
            height={height - 15}
            rx={14}
            ry={14}
            fill={fill}
        />
    )
}

// eslint-disable-next-line react/destructuring-assignment, @typescript-eslint/no-unused-vars, @typescript-eslint/no-explicit-any
const CustomTooltip = ({ active, payload, label, coordinate }: any) => {
    if (active && payload && payload.length) {
        const { x: centerX } = coordinate
        const { turnover } = payload[0].payload
        return (
            <div
                className="CommodityCirculationComponent__tooltip-wrapper"
                style={{ left: `${centerX}px` }}
            >
                <TooltipBg className="CommodityCirculationComponent__tooltip-bg" />
                <p className="CommodityCirculationComponent__tooltip-text">{`${turnover}₽`}</p>
                <div className="CommodityCirculationComponent__tooltip-line" />
            </div>
        )
    }
    return null
}

export const CommodityCirculationComponent: React.FC = () => {
    const [selectedYears, setSelectedYears] = useState(["2024"])
    const [selectedBars, setSelectedBars] = useState<
        { month: string; year: string; turnover: number; id: number }[]
    >([]) // выбранные столбцы
    const [hoveredBarId, setHoveredBarId] = useState<number | null>(null)
    const filterData = useMemo(() => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        return mockData.filter((data: any) => {
            return selectedYears.includes(data.year)
        })
    }, [mockData, selectedYears])

    // вычисление максимального значения
    const maxTurnover = useMemo(() => {
        return Math.max(
            ...filterData.map((data) => {
                return data.turnover
            })
        )
    }, [filterData])

    const yAxisTicks = useMemo(() => {
        return calculateYAxisTicks(maxTurnover)
    }, [mockData, selectedYears])

    // обработчик клика по столбцу
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const handleBarClick = (data: any) => {
        const { month, year, turnover, id } = data
        if (
            selectedBars.some((b) => {
                return b.month === month && b.year === year
            })
        ) {
            setSelectedBars(
                selectedBars.filter((m) => {
                    return !(m.month === month && m.year === year)
                })
            ) // удаляем, если уже выбран
        } else {
            setSelectedBars([...selectedBars, { month, year, turnover, id }]) // добавляем в выбранные
        }
    }

    const totalTurnover = useMemo(() => {
        return selectedBars.length
            ? selectedBars.reduce((acc, curr) => {
                  return acc + curr.turnover
              }, 0)
            : filterData.reduce((sum, d) => {
                  return sum + d.turnover
              }, 0)
    }, [filterData, selectedBars])

    return (
        <div className="CommodityCirculationComponent">
            <div className="CommodityCirculationComponent__header">
                <h3 className="CommodityCirculationComponent__title">
                    Товарооборот
                </h3>
                <Select
                    className="CommodityCirculationComponent__select"
                    mode="multiple"
                    defaultValue={["2024"]}
                    onChange={(value) => {
                        setSelectedYears(value as string[])
                    }}
                >
                    <Option value="2022">2022</Option>
                    <Option value="2023">2023</Option>
                    <Option value="2024">2024</Option>
                </Select>
            </div>
            <div className="CommodityCirculationComponent__main-header">
                <p className="CommodityCirculationComponent__sum">
                    {totalTurnover.toLocaleString()}₽
                </p>
                <button
                    className="CommodityCirculationComponent__btn"
                    type="button"
                >
                    <p className="CommodityCirculationComponent__btn-text">
                        Подробный отчет
                    </p>
                    <BtnArrowIcon className="CommodityCirculationComponent__btn-icon" />
                </button>
            </div>
            <div className="CommodityCirculationComponent__barChart-container">
                <BarChart
                    className="CommodityCirculationComponent__barChart"
                    width={
                        // eslint-disable-next-line no-nested-ternary
                        filterData.length / 12 === 3
                            ? 1515
                            : filterData.length / 12 === 2
                              ? 1010
                              : 505
                    }
                    height={208}
                    data={filterData}
                    // margin={{ bottom: 15 }}
                >
                    {/* <CartesianGrid strokeDasharray="3 3" /> */}
                    <XAxis
                        dataKey="month"
                        tickLine={false}
                        className="CommodityCirculationComponent__XAxis"
                        padding={{ left: 15 }}
                        tickMargin={7}
                    />
                    <YAxis
                        tickCount={3}
                        tickFormatter={formatYAxisTicks}
                        ticks={yAxisTicks}
                        tickLine={false}
                        className="CommodityCirculationComponent__YAxis"
                        minTickGap={1}
                    />
                    <Tooltip
                        cursor={{ fill: "transparent" }}
                        content={<CustomTooltip />}
                        viewBox={{ x: 0, y: 0 }}
                    />
                    <Bar
                        className="CommodityCirculationComponent__bar"
                        dataKey="turnover"
                        fill="#C8C8C8"
                        background={CustomBarShapre}
                        shape={CustomBarShapre}
                        onClick={handleBarClick}
                        isAnimationActive
                        // eslint-disable-next-line @typescript-eslint/no-explicit-any
                        onMouseMove={(e: any) => {
                            if (e && e.payload) {
                                setHoveredBarId(e.payload.id)
                            }
                        }}
                        onMouseLeave={() => {
                            return setHoveredBarId(null)
                        }}
                    >
                        {filterData.map((entry, index) => {
                            return (
                                <Cell
                                    className="CommodityCirculationComponent__cell"
                                    // eslint-disable-next-line react/no-array-index-key
                                    key={`cell-${index}`}
                                    fill={
                                        selectedBars.filter((b) => {
                                            return (
                                                b.month === entry.month &&
                                                b.year === entry.year
                                            )
                                        }).length || hoveredBarId === entry.id
                                            ? "#72A534"
                                            : "#C8C8C8"
                                    }
                                />
                            )
                        })}
                    </Bar>
                </BarChart>
            </div>
        </div>
    )
}
