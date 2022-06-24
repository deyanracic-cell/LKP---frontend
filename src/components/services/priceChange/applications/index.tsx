import React from 'react'
import { ConfigProvider, Space, Spin, Table, Tag } from 'antd'
import ruRU from 'antd/lib/locale-provider/ru_RU'
import { noWrapTitle } from 'modules/utils'
import { IApplicationsProps } from 'types'
import './style.css'

export const ApplicationsComponent: React.FC<IApplicationsProps> = (props: IApplicationsProps) => {

    function getColumns() {
        const commonColumns = [
            {
                title: noWrapTitle('Заявка'),
                dataIndex: 'name',
                key: 'name',
                align: 'left',
            },
            {
                title: noWrapTitle('Номер'),
                dataIndex: 'number',
                key: 'number',
                align: 'left',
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
        <ConfigProvider locale={ruRU}>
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
                onRow={(record, rowIndex) => {
                    return {
                        onDoubleClick: event => {props.rowOnClick(record, rowIndex as number)}, // click row
                        }
                }}
            />
        </ConfigProvider>
    )
}
