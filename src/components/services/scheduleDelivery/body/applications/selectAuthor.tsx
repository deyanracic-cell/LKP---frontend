import React from "react"
import { Select } from "antd"
import "./styles.css"
import { scheduleDeliveryApi } from "api/scheduleDelivery/api"
import { ISelectAuthorProps } from "types"

const { Option } = Select

export const SelectAuthor: React.FC<ISelectAuthorProps> = (props) => {
    const { data: response } =
        scheduleDeliveryApi.endpoints.getApplicationAuthor.useQuery(
            props.user.currentSupplier.id
        )
    return (
        <Select
            style={{ width: "89%" }}
            placeholder="Кем создано"
            size="small"
            defaultValue={props.fromParamsValue}
            onChange={props.fromOnChange}
            loading={props.spin}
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
