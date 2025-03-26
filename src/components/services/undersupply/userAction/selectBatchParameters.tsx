/* eslint-disable */

import React from "react"
import { Select } from "antd"
import { undersupplyApi } from "api/undersupply/api"
import { BatchParametersApiType } from "api/undersupply/types"
import { ISelectBatchParametersPropsType } from "types"
import "./styles.css"

const { Option } = Select

function defaultBatchParameters() {
    return [
        {
            id: "default",
            value: "текущей строки",
        },
    ]
}

const getBatchParameters = (data: BatchParametersApiType | undefined) => {
    // let batchParameters = [];
    let batchParameters = defaultBatchParameters()
    if (data === undefined) return
    if (data.quantityOfGoods > 1) {
        batchParameters.push({
            id: "document",
            value: "всех товаров текущего заказа",
        })
    }
    if (data.quantityOfStores > 1) {
        batchParameters.push({
            id: "stores",
            value: "всех магазинов на дату заказа",
        })
    }
    if (data.quantityOfDocuments > 1) {
        batchParameters.push({
            id: "allDocuments",
            value: "текущего товара во всех заказах",
        })
    }
    return batchParameters
}
export const SelectBatchParameters: React.FC<
    ISelectBatchParametersPropsType
> = (props) => {
    const { data: batchParametersResponse } =
        undersupplyApi.endpoints.getBatchParameters.useQuery(
            props.batchParametersRequest
        )
    let content
    if (batchParametersResponse) {
        content = getBatchParameters(batchParametersResponse?.data)?.map(
            (param) => (
                // @ts-ignore
                <Option
                    key={param.id}
                    className={"select-batchParameters__option"}
                >
                    {param.value}
                </Option>
            )
        )
    }
    return (
        <Select
            className="select-batchParameters"
            placeholder="Укажите операцию"
            value={props.batchParameterValue}
            onChange={(value) => {
                props.setBatchParameterValue(value)
            }}
        >
            {content}
        </Select>
    )
}
