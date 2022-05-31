import React from 'react'
import { ConfigProvider, Space, Spin, Table, Tag } from 'antd'
import ruRU from 'antd/lib/locale-provider/ru_RU'
import { noWrapTitle } from 'modules/utils'
import { IWaresGroupsProps } from 'types'

export const WaresGroupsComponent: React.FC<IWaresGroupsProps> = (props: IWaresGroupsProps) => {

    function getColumns() {
        const commonColumns = [
            {
                title: noWrapTitle('Наименование'),
                dataIndex: 'name',
                key: 'name',
                align: 'left',
            },
            {
                title: noWrapTitle('Дата'),
                dataIndex: 'date',
                key: 'date',
                align: 'left',
            },
        ]

        return commonColumns
    }

    const columns = getColumns()

    return (
        <ConfigProvider locale={ruRU}>
            <Table
                id="waresgroups-table"
                loading={props.loading}
                //@ts-ignore
                columns={columns}
                dataSource={props.data}
                bordered
                size={'small'}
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
                        ? 'ant-table-row-selected'
                        : ''
                }
            />
        </ConfigProvider>
    )
}
