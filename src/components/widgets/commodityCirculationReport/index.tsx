import { BarChart, Bar, XAxis, YAxis, Cell, Tooltip } from "recharts"
import React, { memo, useState } from "react"
import { Select } from "antd"
import "./styles.css"
import { ITurnoverReportComponent } from "types/widgets"
// import { ReactComponent as BtnArrowIcon } from "../../../icons/btn-arrow-icon.svg"
import { formatYAxisTicks } from "./helpers"
import { CustomTooltip } from "./customTooltip"
import { сustomBarShape } from "./customBarShape"
import { useTurnoverData } from "../../../hooks/useTurnoverData"

const { Option } = Select

export const TurnoverReportComponent: React.FC<ITurnoverReportComponent> = memo(
    (props) => {
        const [hoveredBarId, setHoveredBarId] = useState<number | null>(null)
        const { filteredData, yAxisTicks, totalTurnover } = useTurnoverData(
            props.turnoverReportData,
            props.selectedYears,
            props.selectedBars
        )

        return (
            <div className="CommodityCirculationComponent">
                <div className="CommodityCirculationComponent__header">
                    <h3 className="CommodityCirculationComponent__title">
                        Товарооборот
                    </h3>
                    <Select
                        className="CommodityCirculationComponent__select"
                        mode="multiple"
                        defaultValue={[String(props.currentYear - 1)]}
                        onChange={(value) => {
                            props.setSelectedYears(value as string[])
                        }}
                    >
                        <Option value={String(props.currentYear - 3)}>
                            {props.currentYear - 3}
                        </Option>
                        <Option value={String(props.currentYear - 2)}>
                            {props.currentYear - 2}
                        </Option>
                        <Option value={String(props.currentYear - 1)}>
                            {props.currentYear - 1}
                        </Option>
                    </Select>
                </div>
                <div className="CommodityCirculationComponent__main-header">
                    <p className="CommodityCirculationComponent__sum">
                        {totalTurnover.toLocaleString()}₽
                    </p>
                    {/* ВРЕМЕННО СКРЫЛИ
                    <button
                        className="CommodityCirculationComponent__btn"
                        type="button"
                    >
                        <p className="CommodityCirculationComponent__btn-text">
                            Подробный отчет
                        </p>
                        <BtnArrowIcon className="CommodityCirculationComponent__btn-icon" />
                    </button> */}
                </div>
                <div className="CommodityCirculationComponent__barChart-container">
                    <BarChart
                        // eslint-disable-next-line no-nested-ternary
                        className="CommodityCirculationComponent__barChart"
                        width={
                            // eslint-disable-next-line no-nested-ternary
                            filteredData.length / 12 === 3
                                ? 1515
                                : filteredData.length / 12 === 2
                                  ? 1010
                                  : 505
                        }
                        height={208}
                        data={filteredData}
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
                            background={сustomBarShape}
                            shape={сustomBarShape}
                            onClick={props.handleBarClick}
                            isAnimationActive
                            onMouseMove={(e) => {
                                if (e && e.payload) {
                                    setHoveredBarId(e.payload.id)
                                }
                            }}
                            onMouseLeave={() => {
                                return setHoveredBarId(null)
                            }}
                        >
                            {filteredData.map((entry, index) => {
                                return (
                                    <Cell
                                        className="CommodityCirculationComponent__cell"
                                        // eslint-disable-next-line react/no-array-index-key
                                        key={`cell-${index}`}
                                        fill={
                                            props.selectedBars.filter((b) => {
                                                return (
                                                    b.month === entry.month &&
                                                    b.year === entry.year
                                                )
                                            }).length ||
                                            hoveredBarId === entry.id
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
)
