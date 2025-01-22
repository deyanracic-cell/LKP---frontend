/* eslint-disable */

import React from "react"
import { Select } from "antd"
import { undersupplyApi } from "api/undersupply/api"
import { ISelectReasonsPropsType } from "types"
import "./styles.css"
import { inputContainOption } from "modules/antd/utils"

const { Option } = Select

export const SelectReasons: React.FC<ISelectReasonsPropsType> = (props) => {
    const { data } = undersupplyApi.endpoints.getReasonsUndersupply.useQuery()
    // let content;
    // if (batchParametersResponse) {
    //   content = getBatchParameters(batchParametersResponse?.data)?.map(
    //     (param) => (
    //       // @ts-ignore
    //       <Option key={param.id}>{param.value}</Option>
    //     )
    //   );
    // }
    return (
        <Select
            className="select-reason"
            showSearch
            placeholder="Укажите причину"
            optionFilterProp="children"
            filterOption={(input, option) => inputContainOption(input, option)}
            filterSort={(optionA, optionB) =>
                optionA && optionB && optionA.children && optionB.children
                    ? optionA.children
                          .toString()
                          .toLowerCase()
                          .localeCompare(
                              optionB.children.toString().toLowerCase()
                          )
                    : 0
            }
            value={props.reasonId}
            onChange={(value) => props.setReasonValue(value)}
        >
            {data?.data.map((reason) => (
                <Option
                    key={reason.id}
                    value={reason.id}
                    className={"select-reason__option"}
                >
                    {reason.value}
                </Option>
            ))}
            {/* {content} */}
        </Select>
    )
}
