import React from "react"
import { Select } from "antd"
import "./styles.css"
import { scheduleDeliveryApi } from "api/scheduleDelivery/api"
import { ISelectStatusesProps } from "types"

const { Option } = Select

export const SelectStatuses: React.FC<ISelectStatusesProps> = (props) => {
    const { data: response } =
        scheduleDeliveryApi.endpoints.getApplicationStatuses.useQuery()
    return (
        <Select
            style={{ width: "89%" }}
            placeholder="Статус"
            size="small"
            defaultValue={props.statusParamsValue}
            onChange={props.statusOnChange}
            loading={props.spin}
        >
            <Option key="None" value="None">
                Все статусы
            </Option>
            {response?.data.map(
                (e: { id: string; value: string }, index: number) => (
                    <Option key={index} value={e.id}>
                        {e.value}
                    </Option>
                )
            )}
        </Select>
    )
}
