import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';

import { Spin } from 'antd';
import { Select } from 'antd/lib';
import { undersupplyApi } from 'api/undersupply/api';
import { MONTH } from 'const/constants';
import dayjs, { Dayjs } from 'dayjs';
import { Bar, BarChart, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { IRootState } from 'redux/reducers/state';
import { DateFormat } from 'types';

import SelectOfYears from '../../ui/SelectOfYears/SelectOfYears';
import CustomBarShape from '../../widgets/commodityCirculationReport/customBarShape';
import CustomTooltip from '../../widgets/commodityCirculationReport/customTooltip';
import { formatYAxisTicks } from '../../widgets/commodityCirculationReport/helpers';

import './styles.css';

const { Option } = Select;

const getMonthPeriod = (monthIndex: number, year: number) => {
    const startDate: Dayjs = dayjs().year(year).month(monthIndex).startOf('month');
    const endDate: Dayjs = startDate.endOf('month');

    return {
        dateFrom: startDate.format(DateFormat.toStringDDDot),
        dateTo: endDate.format(DateFormat.toStringDDDot),
    };
};

export const ReportsListForm = () => {
    const currentMonth = dayjs().month();
    const currentYear = dayjs().year();

    const currentSupplierId = useSelector((state: IRootState) => state.user.currentSupplier.id);
    const { filterStores } = useSelector((state: IRootState) => state.common);

    const [selectedMonth, setSelectedMonth] = useState(currentMonth);
    const [selectedYear, setSelectedYear] = useState(currentYear);
    const [hoveredBarId, setHoveredBarId] = useState<string | null>(null);

    const [fetchUndersupplyReport, { data: undersupplyInfo, isFetching }] =
        undersupplyApi.endpoints.getUndersupplyReport.useLazyQuery();

    const fetchData = useCallback(async () => {
        if (!currentSupplierId || !filterStores.length) return;

        const stores = filterStores.map((store) => store.id);
        const { dateFrom, dateTo } = getMonthPeriod(selectedMonth, selectedYear);

        try {
            await fetchUndersupplyReport({
                supplierCode: currentSupplierId,
                dateFrom,
                dateTo,
                stores: stores.join(','),
                producers: '',
                segments: '',
            }).unwrap();
        } catch {
            /* empty */
        }
    }, [currentSupplierId, filterStores, selectedMonth, selectedYear, fetchUndersupplyReport]);

    useEffect(() => {
        (async () => {
            await fetchData();
        })();
    }, [fetchData]);

    const totals = useMemo(
        () =>
            undersupplyInfo?.reduce(
                (acc, item) => {
                    acc.sumOrdered += item.sumOrdered || 0;
                    acc.sumBrought += item.sumBrought || 0;
                    acc.sumUnderdelivery += item.sumUnderdelivery || 0;
                    return acc;
                },
                { sumOrdered: 0, sumBrought: 0, sumUnderdelivery: 0 },
            ) ?? { sumOrdered: 0, sumBrought: 0, sumUnderdelivery: 0 },
        [undersupplyInfo],
    );

    const chartData = useMemo(
        () => [
            {
                key: 'ordered',
                name: 'Заказано, руб',
                value: totals.sumOrdered,
            },
            {
                key: 'brought',
                name: 'Приход, руб',
                value: totals.sumBrought,
            },
            {
                key: 'underdelivery',
                name: 'Недопоставка, руб',
                value: totals.sumUnderdelivery,
            },
        ],
        [totals],
    );

    const hasData = useMemo(() => chartData.some((item) => item.value > 0), [chartData]);

    return (
        <section className="ReportsListForm">
            <Spin spinning={isFetching}>
                <div className="ReportsListForm__header">
                    <h3 className="ReportsListForm__title">Уровень сервиса</h3>

                    <div className="ReportsListForm__select-container">
                        <Select
                            className="ReportsListForm__select"
                            defaultValue={currentMonth}
                            onChange={(value) => setSelectedMonth(value)}
                        >
                            {MONTH.map((month, index) => (
                                <Option key={month} value={index}>
                                    {month}
                                </Option>
                            ))}
                        </Select>

                        <SelectOfYears
                            currentYear={currentYear}
                            onChangeYear={(value) => {
                                const currValue = Array.isArray(value) ? value[0] : value;
                                return setSelectedYear(Number(currValue));
                            }}
                        />
                    </div>
                </div>
                <div className="ReportsListForm__barChart-container">
                    <ResponsiveContainer width="95%" height={208}>
                        <BarChart className="ReportsListForm__barChart" data={chartData}>
                            <XAxis
                                dataKey="name"
                                tickLine={false}
                                padding={{ left: 15, right: 15 }}
                                tickMargin={7}
                                interval={0}
                            />
                            <YAxis
                                tickCount={3}
                                tickFormatter={formatYAxisTicks}
                                tickLine={false}
                                ticks={hasData ? undefined : [0, 5000, 10000]}
                                domain={hasData ? ['auto', 'auto'] : [0, 10000]}
                                className="ReportsListForm__YAxis"
                                minTickGap={1}
                            />
                            <Tooltip
                                cursor={{ fill: 'transparent' }}
                                content={<CustomTooltip valueKey="value" suffix="₽" />}
                                labelFormatter={(label) => label as string}
                            />
                            <Bar
                                dataKey="value"
                                className="ReportsListForm__bar"
                                fill="#C8C8C8"
                                isAnimationActive
                                background={CustomBarShape}
                                shape={CustomBarShape}
                                onMouseMove={(e) => {
                                    if (e && e.payload) {
                                        setHoveredBarId(e.payload.key);
                                    }
                                }}
                                onMouseLeave={() => setHoveredBarId(null)}
                            >
                                {chartData.map((entry) => (
                                    <Cell
                                        key={entry.key}
                                        fill={hoveredBarId === entry.key ? '#72A534' : '#C8C8C8'}
                                    />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </Spin>
        </section>
    );
};
