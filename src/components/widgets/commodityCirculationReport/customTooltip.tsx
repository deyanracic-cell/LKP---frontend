import { memo } from 'react';

import { ReactComponent as TooltipBg } from 'icons/bar-tooltip-bg.svg';
import { TooltipProps } from 'recharts';
import { Coordinate } from 'recharts/types/util/types';

// eslint-disable-next-line react/destructuring-assignment
export const CustomTooltip: React.FC<TooltipProps<number, string>> = memo(
    ({ active, payload, coordinate }) => {
        if (active && payload && payload.length) {
            const { x: centerX } = coordinate as Partial<Coordinate>;
            const { turnover } = payload[0].payload;
            return (
                <div
                    className="CommodityCirculationComponent__tooltip-wrapper"
                    style={{ left: `${centerX}px` }}
                >
                    <TooltipBg className="CommodityCirculationComponent__tooltip-bg" />
                    <p className="CommodityCirculationComponent__tooltip-text">{`${turnover}₽`}</p>
                    <div className="CommodityCirculationComponent__tooltip-line" />
                </div>
            );
        }
        return null;
    },
);
