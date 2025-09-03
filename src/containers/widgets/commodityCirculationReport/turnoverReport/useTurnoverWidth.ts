import { useMemo } from 'react';

import { ITurnoverReportData } from 'api/widgets/types';

export const useTurnoverWidth = (
    currentWidth: number,
    menuFold: boolean,
    filteredData: ITurnoverReportData[],
) => {
    const turnoverContainerWidth = useMemo(() => {
        // 1380 точка когда перестраивается на главной макет
        if (currentWidth <= 1380 && !menuFold) {
            // 285 ширина бокового меню, когда открыт
            // 40, это сумма паддингов слева 20 и справа 20
            return currentWidth - 285 - 40;
        }
        // 1199 точка когда перестраивается на главной макет
        else if (currentWidth <= 1199 && menuFold) {
            // 90 ширина бокового меню, когда закрыт
            return currentWidth - 90 - 40;
        }
        // 565 дефолтная ширина по макету дизайна
        return 565;
    }, [currentWidth, menuFold]);

    // в зависимости от количества месяцов в data, перестраиваем ширину
    const barChartWidth = useMemo(() => {
        if (filteredData.length >= 24) {
            return 1515;
        } else if (filteredData.length > 12 && filteredData.length < 24) {
            return 1010;
        }
        return 505;
    }, [filteredData]);

    return { turnoverContainerWidth, barChartWidth };
};
