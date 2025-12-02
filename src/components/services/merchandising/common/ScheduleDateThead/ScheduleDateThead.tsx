import React from 'react';

import { Flex } from 'antd';
import dayjs, { Dayjs } from 'dayjs';

import { classNames } from '../../../../../utils/classNames/classNames';
import { isWeekend } from '../../../../../utils/dayjsHelper';

import cls from './ScheduleDateThead.module.scss';

type ScheduleDateTheadProps = {
    date?: Dayjs | string;
};

export const ScheduleDateThead = ({ date }: ScheduleDateTheadProps) => {
    const d = dayjs(date);
    const dateMods = {
        [cls.weekend]: isWeekend(d.day()),
    };

    const day = d.format('DD');
    const weekDay = d.format('dd');

    return (
        <Flex
            vertical
            align="center"
            className={classNames(cls.MerchandisingScheduleTableThead, dateMods, [])}
        >
            <span>{day}</span>
            <span>{weekDay}</span>
        </Flex>
    );
};
