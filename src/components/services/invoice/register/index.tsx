/* eslint-disable */

import React from "react"
import "./styles.css"
import { IRegistersProps } from "types/invoice"
import { Button, Space, Table, Tooltip, Typography } from "antd"
import { Collapse } from "antd"
import { PlusCircleOutlined } from "@ant-design/icons"
import { ReactComponent as RefreshIcon } from "icons/refresh.svg"
import { filterList, filterSearch, getColumnSearchProps } from "modules/utils"
import { IRegistersTable } from "api/invoice/types"

const { Panel } = Collapse

const { Text } = Typography
export const Register: React.FC<IRegistersProps> = (props: IRegistersProps) => {
    function getColumns() {
        const commonColumns = [
            {
                title: "№ Реестра",
                dataIndex: "number",
                align: "left",
                sorter: (a: any, b: any) => a.number.localeCompare(b.number),
                ...getColumnSearchProps("number", "Реестра"),
            },
            {
                title: "Дата",
                dataIndex: "date",
                align: "left",
                sorter: (a: any, b: any) => a.date.localeCompare(b.date),
            },
            {
                title: "Статус",
                dataIndex: "status",
                align: "left",
                sorter: (a: any, b: any) => a.status.localeCompare(b.status),
                filters: filterList(props.statusFilter, props.loading),
                filterSearch: (input: any, record: any) =>
                    filterSearch(input, record),
                onFilter: (value: string, record: IRegistersTable) =>
                    record.status === value,
            },
            {
                title: "Отработано",
                dataIndex: "completed",
                align: "right",
                render: (completed: number, record: IRegistersTable) => {
                    return (
                        <span>
                            {completed} из {record.numberDocuments}
                        </span>
                    )
                },
            },
            {
                title: "Готовность",
                dataIndex: "percentReady",
                align: "right",
            },
            {
                title: "Ошибки",
                dataIndex: "errors",
                align: "left",
                render: (errors: boolean, record: IRegistersTable) => {
                    return errors ? <Text type="danger">Да</Text> : ""
                },
            },
            {
                title: "В работе с",
                dataIndex: "dateStart",
                align: "left",
                sorter: (a: any, b: any) =>
                    a.dateStart.localeCompare(b.dateStart),
            },
        ]

        return commonColumns
    }

    const columns = getColumns()

    return (
        <Collapse defaultActiveKey={["1"]} ghost onChange={props.chgCollapse}>
            <Panel
                header={
                    <Space size={3}>
                        СПИСОК РЕЕСТРОВ
                        <Tooltip title="Обновить список">
                            <Button
                                className="button-refresh"
                                icon={<RefreshIcon />}
                                ghost={true}
                                shape="circle"
                                onClick={(event) => {
                                    // If you don't want click extra trigger collapse, you can prevent this:
                                    event.stopPropagation()
                                    props.refreshTbls()
                                }}
                            />
                        </Tooltip>
                        <Tooltip title="Сформировать реестр">
                            <Button
                                className="green-plus"
                                ghost={true}
                                shape="circle"
                                icon={
                                    <PlusCircleOutlined
                                        style={{
                                            fontSize: 19,
                                            justifyContent: "center",
                                            display: "flex",
                                        }}
                                        rev={undefined}
                                    />
                                }
                                onClick={(event) => {
                                    // If you don't want click extra trigger collapse, you can prevent this:
                                    event.stopPropagation()
                                    props.createRegister()
                                }}
                            ></Button>
                        </Tooltip>
                    </Space>
                }
                key="1"
            >
                <Table
                    //@ts-ignore
                    columns={columns}
                    id="register-list"
                    dataSource={props.registers}
                    loading={props.loading}
                    bordered
                    size={"small"}
                    pagination={false}
                    scroll={{ y: props.scroll }}
                    onRow={(record, rowIndex) => {
                        return {
                            onClick: (event) => {
                                props.rowOnClick(record, rowIndex as number)
                            }, // click row
                        }
                    }}
                    rowClassName={(record, index) =>
                        record.key === props.selectedRowKey
                            ? "ant-table-row-selected"
                            : ""
                    }
                />
            </Panel>
        </Collapse>
    )
}
