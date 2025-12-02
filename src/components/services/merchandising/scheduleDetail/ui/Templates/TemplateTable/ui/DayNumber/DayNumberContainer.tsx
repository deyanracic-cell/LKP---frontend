import React from 'react';

import { DeleteOutlined } from '@ant-design/icons';
import { Button, Flex } from 'antd';

import { ITemplateColumn } from '../../types';
import { DayNumber } from './DayNumber';

interface IDayNumberContainerProps {
    isModeWeekday: boolean;
    onDelete: (dayNumber: number) => void;
}

export const DayNumberContainer = ({ isModeWeekday, onDelete }: IDayNumberContainerProps) => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    return (_value: number, _: ITemplateColumn, index: number) => {
        return (
            <Flex justify="space-between" align="center">
                <DayNumber transformValueToWeekDay={isModeWeekday} value={_value} />
                {!isModeWeekday && (
                    <Button type="text" icon={<DeleteOutlined />} onClick={() => onDelete(index)} />
                )}
            </Flex>
        );
    };
};
