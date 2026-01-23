import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

import { Spin } from 'antd';
import { undersupplyApi } from 'api/undersupply/api';
import { RU_SHORT_MONTHS } from 'const/constants';
import dayjs from 'dayjs';
import { Bar, BarChart, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { IRootState } from 'redux/reducers/state';

import SelectOfYears from '../../ui/SelectOfYears/SelectOfYears';
import CustomBarShape from '../../widgets/commodityCirculationReport/customBarShape';
import CustomTooltip from '../../widgets/commodityCirculationReport/customTooltip';

import './styles.css';

export const ReportsListForm = () => {
    const currentYear = dayjs().year();

    const currentSupplierId = useSelector((state: IRootState) => state.user.currentSupplier.id);
    const { filterStores } = useSelector((state: IRootState) => state.common);
    const [selectedYear, setSelectedYear] = useState(currentYear);
    const [hoveredBarId, setHoveredBarId] = useState<string | null>(null);

    const [fetchUndersupplyReport, { data: undersupplyInfo, isFetching }] =
        undersupplyApi.endpoints.getUndersupplyReport.useLazyQuery();

    const fetchData = useCallback(async () => {
        if (!currentSupplierId || !filterStores.length) return;

        const stores = filterStores.map((store) => store.id);

        try {
            await fetchUndersupplyReport({
                supplierCode: currentSupplierId,
                dateFrom: `01.01.${selectedYear}`,
                dateTo: `31.12.${selectedYear}`,
                stores: stores.join(','),
                producers: '',
                segments: '',
            }).unwrap();
        } catch {
            /* empty */
        }
    }, [currentSupplierId, filterStores, selectedYear, fetchUndersupplyReport]);

    useEffect(() => {
        (async () => {
            await fetchData();
        })();
    }, [fetchData]);

    const chartData = useMemo(() => {
        const sums = (undersupplyInfo ?? []).reduce(
            (acc, item) => {
                if (!item.orderDate) return acc;

                const date = dayjs(item.orderDate, 'DD.MM.YYYY', true);
                if (!date.isValid()) return acc;
                if (date.year() !== selectedYear) return acc;

                const monthIndex = date.month(); // 0..11

                acc[monthIndex].sumOrdered += item.sumOrdered ?? 0;
                acc[monthIndex].sumBrought += item.sumBrought ?? 0;

                return acc;
            },
            Array.from({ length: 12 }, () => ({
                sumOrdered: 0,
                sumBrought: 0,
            })),
        );

        return RU_SHORT_MONTHS.map((month, i) => {
            const { sumOrdered, sumBrought } = sums[i];

            return {
                id: `${selectedYear}-${String(i + 1).padStart(2, '0')}`,
                month,
                value: sumOrdered > 0 ? Number(((sumBrought / sumOrdered) * 100).toFixed(2)) : 0,
                year: selectedYear,
            };
        });
    }, [selectedYear, undersupplyInfo]);

    return (
        <section className="ReportsListForm">
            <Spin spinning={isFetching}>
                <div className="ReportsListForm__header">
                    <h3 className="ReportsListForm__title">Уровень сервиса</h3>
                    <div className="ReportsListForm__select-container">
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
                    <ResponsiveContainer width="100%" height={208}>
                        <BarChart className="ReportsListForm__barChart" data={chartData}>
                            <XAxis
                                dataKey="month"
                                tickLine={false}
                                padding={{ left: 15, right: 15 }}
                                tickMargin={7}
                                interval={0}
                            />
                            <YAxis
                                tickLine={false}
                                domain={[0, 100]}
                                ticks={[0, 50, 100]}
                                tickFormatter={(v) => `${v}%`}
                                className="ReportsListForm__YAxis"
                                minTickGap={1}
                            />
                            <Tooltip
                                cursor={{ fill: 'transparent' }}
                                content={<CustomTooltip valueKey="value" suffix="%" />}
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
                                        setHoveredBarId(e.payload.id);
                                    }
                                }}
                                onMouseLeave={() => setHoveredBarId(null)}
                            >
                                {chartData.map((entry) => (
                                    <Cell
                                        key={entry.id}
                                        fill={hoveredBarId === entry.id ? '#72A534' : '#C8C8C8'}
                                    />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
                <div className="ReportsListForm__link-wrapper">
                    <Link
                        to="/services/undersupplyReport"
                        title="Детализация"
                        className="ReportsListForm__link"
                    >
                        Детализация
                    </Link>
                </div>
            </Spin>
        </section>
    );
};
