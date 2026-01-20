import { FC, memo } from 'react';

import { ReactComponent as TooltipBg } from 'icons/bar-tooltip-bg.svg';
import { TooltipProps } from 'recharts';
import { Coordinate } from 'recharts/types/util/types';

type CustomTooltipOwnProps = {
    valueKey: string;
    suffix?: string;
};

type CustomTooltipProps = TooltipProps<number, string> & CustomTooltipOwnProps;

const CustomTooltip: FC<CustomTooltipProps> = memo(
    ({ active, payload, coordinate, valueKey, suffix = '' }) => {
        if (!active || !payload || !payload.length || !coordinate) return null;

        const { x: centerX } = coordinate as Partial<Coordinate>;
        const rawPayload = payload[0]?.payload;
        const value = rawPayload?.[valueKey];

        if (value == null) return null;

        return (
            <div
                className="CommodityCirculationComponent__tooltip-wrapper"
                style={{ left: `${centerX}px` }}
            >
                <TooltipBg className="CommodityCirculationComponent__tooltip-bg" />
                <p className="CommodityCirculationComponent__tooltip-text">{`${value} ${suffix}`}</p>
                <div className="CommodityCirculationComponent__tooltip-line" />
            </div>
        );
    },
);

export default CustomTooltip;
