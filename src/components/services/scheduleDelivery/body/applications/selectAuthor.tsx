/* eslint-disable */

import React from "react"
import { Select } from "antd"
import "./styles.css"
import { scheduleDeliveryApi } from "api/scheduleDelivery/api"
import { ISelectAuthorProps } from "types"

const { Option } = Select

export const SelectAuthor: React.FC<ISelectAuthorProps> = ({
    fromParamsValue,
    fromOnChange,
    spin,
    user,
}) => {
    const { data: response } =
        scheduleDeliveryApi.endpoints.getApplicationAuthor.useQuery(
            user.currentSupplier.id
        )
    return (
        <Select
            className="SelectAuthor"
            // style={{ width: "89%" }}
            placeholder="Кем создано"
            size="small"
            defaultValue={fromParamsValue}
            onChange={fromOnChange}
            loading={spin}
        >
            <Option key="None" value="None">
                Все создатели
            </Option>
            {response?.data.map((e: { id: string; value: string }) => (
                <Option key={e.id} value={e.id}>
                    {e.value}
                </Option>
            ))}
        </Select>
    )
}
