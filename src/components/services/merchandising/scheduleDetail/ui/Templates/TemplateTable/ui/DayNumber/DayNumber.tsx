import { useMemo } from 'react';

import dayjs from 'dayjs';
import { classNames } from 'utils/classNames/classNames';
import { isWeekendCustom } from 'utils/dayjsHelper';

import cls from './DayNumber.module.scss';

interface DayOfWeekProps {
    className?: string;
    value: number;
    transformValueToWeekDay: boolean;
}

export const DayNumber = ({
    className,
    value,
    transformValueToWeekDay = false,
}: DayOfWeekProps) => {
    const mods = {
        [cls.weekend]: transformValueToWeekDay && isWeekendCustom(value),
    };

    const formattedValue = useMemo(() => {
        return transformValueToWeekDay
            ? dayjs()
                  .isoWeekday(value + 1)
                  .format('dddd')
            : value;
    }, [transformValueToWeekDay, value]);

    return <span className={classNames('', mods, [className])}>{formattedValue}</span>;
};
