/* eslint-disable */

import React from "react"
import { Table, Tooltip, Typography } from "antd"
import { getColumnSearchProps, noWrapTitle } from "modules/utils"
import { IWaresGroupsProps } from "types"
import { IWaresGroupsResponse } from "api/priceChange/types"

const { Text } = Typography
export const WaresGroupsComponent: React.FC<IWaresGroupsProps> = (
    props: IWaresGroupsProps
) => {
    function getColumns() {
        const commonColumns = [
            {
                title: noWrapTitle("Наименование прайс-листа"),
                dataIndex: "name",
                key: "name",
                align: "left",
                sorter: (a: IWaresGroupsResponse, b: IWaresGroupsResponse) =>
                    a.name.localeCompare(b.name),
                render: (name: string, record: IWaresGroupsResponse) =>
                    !record.active ? (
                        <Tooltip title="Неактивный прайс-лист">
                            <Text type="danger">{name}</Text>
                        </Tooltip>
                    ) : (
                        name
                    ),
                ...getColumnSearchProps("name", "прайс-листа"),
            },
            {
                title: noWrapTitle("Дата"),
                dataIndex: "date",
                key: "date",
                align: "left",
            },
        ]

        return commonColumns
    }

    const columns = getColumns()

    return (
        <Table
            id="waresgroups-table"
            loading={props.loading}
            //@ts-ignore
            columns={columns}
            dataSource={props.data}
            bordered
            size={"small"}
            pagination={false}
            sticky={true}
            onRow={(record, rowIndex) => {
                return {
                    onClick: (event) => {
                        props.rowOnClick(record)
                    },
                }
            }}
            rowClassName={(record, index) =>
                props.waresGroupState?.id === record.key
                    ? "ant-table-row-selected"
                    : ""
            }
        />
    )
}
