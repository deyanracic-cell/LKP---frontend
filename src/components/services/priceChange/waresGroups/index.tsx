/* eslint-disable */

import React from "react"
import { Table, Tooltip, Typography } from "antd"
import { getColumnSearchProps, noWrapTitle } from "modules/utils"
import { IWaresGroupsProps } from "types"
import { IWaresGroupsResponse } from "api/priceChange/types"
import "./style.css"

const { Text } = Typography
export const WaresGroupsComponent: React.FC<IWaresGroupsProps> = (
    props: IWaresGroupsProps
) => {
    function getColumns() {
        const commonColumns = [
            {
                title: (
                    <p className="WaresGroupsComponent__headerTitle">
                        Наименование прайс-листа
                    </p>
                ),
                dataIndex: "name",
                key: "name",
                align: "left",
                sorter: (a: IWaresGroupsResponse, b: IWaresGroupsResponse) =>
                    a.name.localeCompare(b.name),
                render: (name: string, record: IWaresGroupsResponse) =>
                    !record.active ? (
                        <Tooltip title="Неактивный прайс-лист">
                            <p className="WaresGroupsComponent__cellText WaresGroupsComponent__cellText_danger">
                                {name}
                            </p>
                        </Tooltip>
                    ) : (
                        <p className="WaresGroupsComponent__cellText">{name}</p>
                    ),
                ...getColumnSearchProps("name", "прайс-листа"),
            },
            {
                title: (
                    <p className="WaresGroupsComponent__headerTitle">Дата</p>
                ),
                dataIndex: "date",
                key: "date",
                align: "left",
                render: (date: string) => {
                    return (
                        <p className="WaresGroupsComponent__cellText">{date}</p>
                    )
                },
            },
        ]

        return commonColumns
    }

    const columns = getColumns()

    return (
        <Table
            id="waresgroups-table"
            className="WaresGroupsComponent"
            loading={props.loading}
            // @ts-ignore
            columns={columns}
            dataSource={props.data}
            bordered
            size="small"
            pagination={false}
            sticky
            onRow={(record, rowIndex) => {
                return {
                    onClick: (event) => {
                        props.rowOnClick(record)
                    },
                }
            }}
            rowClassName={(record, index) =>
                props.waresGroupState?.id === record.key
                    ? "ant-table-row-selected WaresGroupsComponent__rowSelected"
                    : ""
            }
        />
    )
}
