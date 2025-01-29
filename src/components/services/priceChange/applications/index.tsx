/* eslint-disable */

import React from "react"
import { Button, DatePicker, Space, Table } from "antd"
import { getColumnSearchProps } from "modules/utils"
import { DateFormat, IApplicationsProps } from "types"
import locale from "antd/es/date-picker/locale/ru_RU"
import "./style.css"
import { IApplications } from "api/priceChange/types"

export const ApplicationsComponent: React.FC<IApplicationsProps> = (
    props: IApplicationsProps
) => {
    function getColumns() {
        const commonColumns = [
            {
                title: (
                    <p className="ApplicationsComponent__headerTitle">
                        Заявки на изменение цен
                    </p>
                ),
                width: 500,
                dataIndex: "name",
                key: "name",
                align: "left",
                sortOrder: "ascend",
                sorter: (a: IApplications, b: IApplications) =>
                    (a.sortStatus ? a.sortStatus : 0) -
                    (b.sortStatus ? b.sortStatus : 0),
                render: (
                    name: string,
                    record: IApplications,
                    rowIndex: Number
                ) => {
                    return (
                        <Button
                            type="link"
                            size="small"
                            className="ApplicationsComponent__btnName"
                            onClick={(event) => {
                                event.stopPropagation()
                                props.rowOnClick(record, rowIndex as number)
                            }}
                        >
                            {record.error ? (
                                <p className="ApplicationsComponent__cellText ApplicationsComponent__cellText_danger">
                                    {name}
                                </p>
                            ) : (
                                <p className="ApplicationsComponent__cellText">
                                    {name}
                                </p>
                            )}
                        </Button>
                    )
                },
                ...getColumnSearchProps(
                    "name",
                    "по заявке",
                    props.confirmSearch,
                    undefined,
                    undefined,
                    props.filterParams.name ? true : false
                ),
            },
            {
                title: (
                    <p className="ApplicationsComponent__headerTitle">Номер</p>
                ),
                dataIndex: "number",
                key: "number",
                align: "left",
                ...getColumnSearchProps(
                    "number",
                    "по номеру",
                    props.confirmSearch,
                    undefined,
                    undefined,
                    props.filterParams.number ? true : false
                ),
                render: (number: string) => {
                    return (
                        <p className="ApplicationsComponent__cellText">
                            {number}
                        </p>
                    )
                },
            },
            {
                title: (
                    <Space>
                        <p className="ApplicationsComponent__headerTitle">
                            Дата применения цены
                        </p>
                        <DatePicker
                            // className="range-picker"
                            format={DateFormat.toStringDDDot}
                            size="small"
                            locale={locale}
                            allowClear={true}
                            onChange={props.datePickerOnChangeHandler}
                        />
                    </Space>
                ),
                dataIndex: "date",
                key: "date",
                align: "left",
                render: (date: string) => {
                    return (
                        <p className="ApplicationsComponent__cellText">
                            {date}
                        </p>
                    )
                },
            },
        ]
        return commonColumns
    }

    const columns = getColumns()

    return (
        <Table
            id="applications-table"
            className="ApplicationsComponent"
            loading={props.loading}
            // @ts-ignore
            columns={columns}
            dataSource={props.data}
            bordered={false}
            size="small"
            pagination={false}
            sticky
            expandable={{
                expandedRowKeys: props.expandedRowKeys,
                expandRowByClick: true,
                onExpand: (expanded: boolean, record: IApplications) => {
                    props.onExpand(expanded, record.key)
                },
            }}
            rowClassName={(record, index) =>
                (record.focus ? "scroll-to-row" : "") +
                (props.editApplicationId &&
                record.applicationId === props.editApplicationId
                    ? " ant-table-row-selected ApplicationsComponent__row ApplicationsComponent__row_selected"
                    : "ApplicationsComponent__row")
            }
            onRow={(record, rowIndex) => {
                return {
                    onDoubleClick: (event) => {
                        props.rowOnClick(record, rowIndex as number)
                    }, // click row
                }
            }}
        />
    )
}
