import { useMemo } from 'react';

import { ITurnoverReportData } from 'api/widgets/types';
import { calculateYAxisTicks } from 'components/widgets/commodityCirculationReport/helpers';
import { RU_SHORT_MONTHS } from 'const/constants';
import dayjs from 'dayjs';

export const useTurnoverData = (
    turnoverReportData: ITurnoverReportData[],
    selectedYears: string[],
    selectedBars: ITurnoverReportData[],
) => {
    let filteredData = useMemo(() => {
        return turnoverReportData.filter((data) => {
            return selectedYears.includes(data.year);
        });
    }, [turnoverReportData, selectedYears]);

    const currentYear = String(dayjs().year());

    if (
        selectedYears.length === 1 &&
        selectedYears[0] === currentYear &&
        filteredData.length !== 12
    ) {
        const allMonth = RU_SHORT_MONTHS.map((monthName, idx) => {
            const existing = filteredData.find((el) => el.month === monthName);

            return (
                existing ?? {
                    id: dayjs().startOf('year').add(idx, 'month').format('YYYY-MM-DD'),
                    month: monthName,
                    turnover: 0,
                    year: currentYear,
                }
            );
        });

        filteredData = allMonth;
    }

    const maxTurnover = useMemo(() => {
        return Math.max(
            ...filteredData.map((data) => {
                return data.turnover;
            }),
        );
    }, [filteredData]);

    const yAxisTicks = useMemo(() => {
        return calculateYAxisTicks(maxTurnover);
    }, [maxTurnover]);

    const totalTurnover = useMemo(() => {
        return selectedBars.length
            ? selectedBars.reduce((acc, curr) => {
                  return acc + curr.turnover;
              }, 0)
            : filteredData.reduce((sum, d) => {
                  return sum + d.turnover;
              }, 0);
    }, [filteredData, selectedBars]);

    return {
        filteredData,
        maxTurnover,
        yAxisTicks,
        totalTurnover,
    };
};
