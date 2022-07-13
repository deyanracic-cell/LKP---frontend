import React from 'react'
import { ConfigProvider, Modal, Table} from 'antd'
import ruRU from 'antd/lib/locale-provider/ru_RU'
import { IHistoryProps, IHistoryWaresLists } from 'types'
import './styles.css'

export const HistoryComponent: React.FC<IHistoryProps> = (props: IHistoryProps) => {

    function getColumns() {
        const commonColumns = [
            {
                title: 'Период',
                dataIndex: 'period',
                align: 'left',
                sorter: (a:IHistoryWaresLists, b:IHistoryWaresLists) => a.period.localeCompare(b.period),
            },
            {
                title: 'Прайс-лист',
                dataIndex: 'waresgroup',
                align: 'left',
            },
            {
                title: 'Номенклатура',
                dataIndex: 'wares',
                align: 'left',
            },
            {
                title: 'Регион',
                dataIndex: 'region',
                align: 'left',
                sorter: (a:IHistoryWaresLists, b:IHistoryWaresLists) => a.region.localeCompare(b.region),
            },
            {
                title: 'Цена',
                width: 80,
                dataIndex: 'price',
                align: 'right',
                sorter: (a:IHistoryWaresLists, b:IHistoryWaresLists) =>  a.price - b.price,
            },
            {
                title: '% изменения',
                width: 130,
                dataIndex: 'percent',
                align: 'right',
                sorter: (a:IHistoryWaresLists, b:IHistoryWaresLists) =>  a.percent - b.percent,
            }
        ]

        return commonColumns
    }

    const columns = getColumns()

    return (
        
        <Modal
            className="modal"
            width="calc(60vw)"
            centered
            keyboard={false}
            maskClosable={false}
            getContainer={false}
            title="История изменения цены прайс-листа"
            visible={props.visible}
            onCancel={props.closeModal}            
            footer={null}
        >
            <ConfigProvider locale={ruRU}>
                <Table
                    id="history-wares-table"
                    loading={props.loading}
                    //@ts-ignore
                    columns={columns}
                    dataSource={props.data}
                    rowKey="id"
                    bordered
                    size={'small'}
                    pagination={false}
                    sticky={true}
                    scroll={{x: 'max-content'}}
                />
            </ConfigProvider>
        </Modal>
    )
}
