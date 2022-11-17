import React from 'react'
import { Table} from 'antd'
import { IHistoryProps } from 'types'
import './styles.css'
import { ModalDraggable } from 'containers/main/draggableModal'
import { priceChangeApi } from 'api/priceChange/api'
import { IHistoryWaresResponse } from 'api/priceChange/types'

export const HistoryComponent: React.FC<IHistoryProps> = (props: IHistoryProps) => {
    const { data, isFetching: loading } = priceChangeApi.endpoints.getWaresPriceHistory.useQuery(props.historyParams, {skip: !props.visible});

    function getColumns() {
        const commonColumns = [
            {
                title: 'Период',
                dataIndex: 'period',
                align: 'left',
                sorter: (a:IHistoryWaresResponse, b:IHistoryWaresResponse) => a.period.localeCompare(b.period),
            },
            {
                title: 'Прайс-лист',
                dataIndex: 'waresgroupName',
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
                className: "min-width",
                sorter: (a:IHistoryWaresResponse, b:IHistoryWaresResponse) => a.region.localeCompare(b.region),
            },
            {
                title: 'Цена',
                width: 80,
                dataIndex: 'price',
                align: 'right',
                sorter: (a:IHistoryWaresResponse, b:IHistoryWaresResponse) =>  a.price - b.price,
            },
            {
                title: '% изменения',
                width: 130,
                dataIndex: 'percent',
                align: 'right',
                sorter: (a:IHistoryWaresResponse, b:IHistoryWaresResponse) =>  a.percent - b.percent,
            }
        ]

        return commonColumns
    }

    const columns = getColumns()

    return (
        
        <ModalDraggable
            className="modal"
            width="calc(60vw)"
            centered
            keyboard={false}
            maskClosable={false}
            getContainer={false}
            title="История изменения цены прайс-листа"
            open={props.visible}
            onCancel={props.closeModal}            
            footer={null}
        >
                <Table
                    id="history-wares-table"
                    loading={loading}
                    //@ts-ignore
                    columns={columns}
                    dataSource={data}
                    rowKey="id"
                    bordered
                    size={'small'}
                    pagination={false}
                    sticky={true}
                    scroll={{x: 'max-content'}}
                />
        </ModalDraggable>
    )
}
