import { BarChart, Bar, XAxis, YAxis, Cell, Tooltip } from "recharts"
import React, { memo } from "react"
import { Select } from "antd"
import "./styles.css"
import { ITurnoverReportComponent } from "types/widgets"
// import { ReactComponent as BtnArrowIcon } from "../../../icons/btn-arrow-icon.svg"
import { formatYAxisTicks } from "./helpers"
import { CustomTooltip } from "./customTooltip"
import { сustomBarShape } from "./customBarShape"

const { Option } = Select

export const TurnoverReportComponent: React.FC<ITurnoverReportComponent> = memo(
    (props) => {
        return (
            <div
                className="CommodityCirculationComponent"
                style={{ width: props.turnoverContainerWidth }}
            >
                <div className="CommodityCirculationComponent__header">
                    <h3 className="CommodityCirculationComponent__title">
                        Товарооборот
                    </h3>
                    <Select
                        className="CommodityCirculationComponent__select"
                        mode="multiple"
                        defaultValue={[String(props.currentYear)]}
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
                        <Option value={String(props.currentYear)}>
                            {props.currentYear}
                        </Option>
                    </Select>
                </div>
                <div className="CommodityCirculationComponent__main-header">
                    <p className="CommodityCirculationComponent__sum">
                        {props.totalTurnover.toLocaleString()}₽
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
                        className="CommodityCirculationComponent__barChart"
                        width={props.barChartWidth}
                        height={208}
                        data={props.filteredData}
                    >
                        {/* <CartesianGrid strokeDasharray="3 3" /> */}
                        <XAxis
                            dataKey="month"
                            tickLine={false}
                            className="CommodityCirculationComponent__XAxis"
                            padding={{ left: 15 }}
                            tickMargin={7}
                            interval={0}
                        />
                        <YAxis
                            tickCount={3}
                            tickFormatter={formatYAxisTicks}
                            ticks={props.yAxisTicks}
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
                                    props.setHoveredBarId(e.payload.id)
                                }
                            }}
                            onMouseLeave={() => {
                                return props.setHoveredBarId(null)
                            }}
                        >
                            {props.filteredData.map((entry) => {
                                return (
                                    <Cell
                                        className="CommodityCirculationComponent__cell"
                                        key={entry.id}
                                        fill={
                                            props.selectedBars.filter((b) => {
                                                return (
                                                    b.month === entry.month &&
                                                    b.year === entry.year
                                                )
                                            }).length ||
                                            props.hoveredBarId === entry.id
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
