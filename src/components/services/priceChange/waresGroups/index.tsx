import React from "react"
import { Table, Tooltip } from "antd"
import { getColumnSearchProps } from "modules/utils"
import { IValue } from "types"
import { IWaresGroupsResponse } from "api/priceChange/types"
import "./style.css"

interface IWaresGroupsComponentProps {
    isLoading: boolean
    waresGroups: IWaresGroupsResponse[]
    clickOnRowInTable: (record: IWaresGroupsResponse) => void
    selectedWaresGroup: IValue | null
}

export const WaresGroupsComponent: React.FC<IWaresGroupsComponentProps> = ({
    isLoading,
    waresGroups,
    selectedWaresGroup,
    clickOnRowInTable,
}) => {
    const columns = [
        {
            title: (
                <p className="WaresGroupsComponent__headerTitle">
                    Наименование прайс-листа
                </p>
            ),
            dataIndex: "name",
            key: "name",
            align: "left",
            sorter: (a: IWaresGroupsResponse, b: IWaresGroupsResponse) => {
                return a.name.localeCompare(b.name)
            },
            render: (name: string, record: IWaresGroupsResponse) => {
                return !record.active ? (
                    <Tooltip title="Неактивный прайс-лист">
                        <p className="WaresGroupsComponent__cellText WaresGroupsComponent__cellText_danger">
                            {name}
                        </p>
                    </Tooltip>
                ) : (
                    <p className="WaresGroupsComponent__cellText">{name}</p>
                )
            },
            ...getColumnSearchProps("name", "прайс-листа"),
        },
        {
            title: <p className="WaresGroupsComponent__headerTitle">Дата</p>,
            dataIndex: "date",
            key: "date",
            align: "left",
            render: (date: string) => {
                return <p className="WaresGroupsComponent__cellText">{date}</p>
            },
        },
    ]

    return (
        <Table
            id="waresgroups-table"
            className="WaresGroupsComponent"
            loading={isLoading}
            // @ts-ignore
            columns={columns}
            dataSource={waresGroups}
            size="small"
            pagination={false}
            sticky
            onRow={(record) => {
                return {
                    onClick: () => clickOnRowInTable(record),
                }
            }}
            rowClassName={(record) => {
                return selectedWaresGroup?.id === record.key
                    ? "ant-table-row-selected WaresGroupsComponent__rowSelected"
                    : ""
            }}
        />
    )
}
