import React from 'react'
import './styles.css'
import { IRegisterDataComponent } from 'types/invoice'
import { ConfigProvider, Table } from 'antd'
import ruRU from 'antd/lib/locale-provider/ru_RU'

export const RegisterData: React.FC<IRegisterDataComponent> = (props: IRegisterDataComponent) => {
    
    function getColumns() {
        const commonColumns = [
            {
                title: '№ приходной',
                dataIndex: 'number',
                key: 'number',
                align: 'left',
            },
            {
                title: '№ накладной',
                dataIndex: 'numberTtn',
                key: 'numberTtn',
                align: 'left',
            }
        ]

        return commonColumns
    }
    
    const columns = getColumns()

    return (
        <ConfigProvider locale={ruRU}>
            <Table
                // loading={props.loading}
                //@ts-ignore
                columns={columns}
                dataSource={props.data}
                bordered
                size={"small"}
                pagination={false}
                scroll={{ x: 'max-content'}} 
                sticky={true}
            />
        </ConfigProvider>
    )
}
