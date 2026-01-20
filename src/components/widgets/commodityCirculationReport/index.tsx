import { FC, memo } from 'react';

import { Bar, BarChart, Cell, Tooltip, XAxis, YAxis } from 'recharts';
import { ITurnoverReportComponent } from 'types/widgets';

import SelectOfYears from '../../ui/SelectOfYears/SelectOfYears';
import CustomBarShape from './customBarShape';
import CustomTooltip from './customTooltip';
// import { ReactComponent as BtnArrowIcon } from "../../../icons/btn-arrow-icon.svg"
import { formatYAxisTicks } from './helpers';

import './styles.css';

const TurnoverReportComponent: FC<ITurnoverReportComponent> = memo((props) => {
    return (
        <div
            className="CommodityCirculationComponent"
            style={{ width: props.turnoverContainerWidth }}
        >
            <div className="CommodityCirculationComponent__header">
                <h3 className="CommodityCirculationComponent__title">Товарооборот</h3>
                <SelectOfYears
                    currentYear={props.currentYear}
                    onChangeYear={(value) => {
                        const currValue = Array.isArray(value) ? value : [value];
                        props.setSelectedYears(currValue);
                    }}
                    mode="multiple"
                />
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
                        cursor={{ fill: 'transparent' }}
                        content={<CustomTooltip valueKey="turnover" suffix="₽" />}
                        viewBox={{ x: 0, y: 0 }}
                    />
                    <Bar
                        className="CommodityCirculationComponent__bar"
                        dataKey="turnover"
                        fill="#C8C8C8"
                        background={CustomBarShape}
                        shape={CustomBarShape}
                        onClick={props.handleBarClick}
                        isAnimationActive
                        onMouseMove={(e) => {
                            if (e && e.payload) {
                                props.setHoveredBarId(e.payload.id);
                            }
                        }}
                        onMouseLeave={() => {
                            return props.setHoveredBarId(null);
                        }}
                    >
                        {props.filteredData.map((entry) => {
                            return (
                                <Cell
                                    className="CommodityCirculationComponent__cell"
                                    key={entry.id}
                                    fill={
                                        props.selectedBars.filter((b) => {
                                            return b.month === entry.month && b.year === entry.year;
                                        }).length || props.hoveredBarId === entry.id
                                            ? '#72A534'
                                            : '#C8C8C8'
                                    }
                                />
                            );
                        })}
                    </Bar>
                </BarChart>
            </div>
        </div>
    );
});

export default TurnoverReportComponent;
