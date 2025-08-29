/* eslint-disable */

import React from 'react';
import { Select } from 'antd';
import './styles.css';
import { scheduleDeliveryApi } from 'api/scheduleDelivery/api';
import { ISelectStatusesProps } from 'types';

const { Option } = Select;

export const SelectStatuses: React.FC<ISelectStatusesProps> = ({
    statusParamsValue,
    statusOnChange,
    spin,
}) => {
    const { data: response } = scheduleDeliveryApi.endpoints.getApplicationStatuses.useQuery();
    return (
        <Select
            className="SelectStatuses"
            // style={{ width: "89%" }}
            placeholder="Статус"
            size="small"
            defaultValue={statusParamsValue}
            onChange={statusOnChange}
            loading={spin}
        >
            <Option key="None" value="None">
                Все статусы
            </Option>
            {response?.data.map((e: { id: string; value: string }) => (
                <Option key={e.id} value={e.id}>
                    {e.value}
                </Option>
            ))}
        </Select>
    );
};
