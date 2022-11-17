import React from 'react'
import { Button, Space, Table } from 'antd'
import { noWrapTitle } from 'modules/utils'
import { IApplicationsProps } from 'types'
import './style.css'
import { IApplications } from 'api/priceChange/types'

export const ApplicationsComponent: React.FC<IApplicationsProps> = (
    props: IApplicationsProps
) => {
    function getColumns() {
        const commonColumns = [
            {
                title: noWrapTitle('Заявка'),
                dataIndex: 'name',
                key: 'name',
                align: 'left',
                sortOrder: 'ascend',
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
                            style={{ padding: 0 , whiteSpace: "break-spaces", width: "80%", textAlign: "left"}}
                            onClick={(event) => {
                                event.stopPropagation()
                                props.rowOnClick(record, rowIndex as number)
                            }}
                        >
                            {/* <span style={{whiteSpace: "break-spaces", textAlign: "left"}}>{name}</span> */}
                            {name}
                        </Button>
                    )
                },
            },
            {
                title: noWrapTitle('Номер'),
                dataIndex: 'number',
                key: 'number',
                align: 'left',
                // ...getColumnSearchProps("number", "по номеру"),
            },
            {
                title: noWrapTitle('Дата применения цены'),
                dataIndex: 'date',
                key: 'date',
                align: 'left',
            },
        ]

        return commonColumns
    }

    const columns = getColumns()

    return (
        <Table
            id="applications-table"
            loading={props.loading}
            //@ts-ignore
            columns={columns}
            dataSource={props.data}
            bordered
            size={'small'}
            pagination={false}
            sticky={true}
            expandable={{
                expandedRowKeys: props.expandedRowKeys,
                expandRowByClick: true,
                onExpand: (expanded: boolean, record: IApplications) => {
                    props.onExpand(expanded, record.key)
                },
            }}
            rowClassName={(record, index) =>
                (record.focus ? 'scroll-to-row' : '') +
                (props.editApplicationId &&
                record.applicationId === props.editApplicationId
                    ? ' ant-table-row-selected'
                    : '')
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
