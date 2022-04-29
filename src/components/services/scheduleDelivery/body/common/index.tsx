import 'antd/dist/antd.css'
import '../styles.css'
import './stylesSchdComm.css'
import { Table } from 'antd'
import { ITableScheduleFormProps } from 'types'
import ruRU from 'antd/lib/locale-provider/ru_RU'
import { ConfigProvider } from 'antd'
import { getColumnSearchProps } from 'modules/utils'

export const TableScheduleForm: React.FC<ITableScheduleFormProps> = (props) => {
    function getColumns() {
        const commonColumns = [
            {
                title: 'Магазины',
                dataIndex: 'store',
                key: 'store',
                align: 'left',
                fixed: 'left',
                width: 500,
                //@ts-ignore
                sorter: (a, b) => a.store.localeCompare(b.store),
                ...getColumnSearchProps('store', 'Магазинов'),
            },
            ...props.columnsAdd,
        ]

        return commonColumns
    }

    const columns = getColumns()

    return (
        <ConfigProvider locale={ruRU}>
            <Table
                className="schedule-table"
                id="schedule-table"
                loading={props.loading}
                columns={columns}
                dataSource={props.tableContent}
                bordered
                pagination={false}
                size={'small'}
                scroll={{ x: 'max-content' }}
                rowClassName={(record, index) =>
                    index % 2 === 0
                        ? 'table-row-light schedule-tr'
                        : 'table-row-dark schedule-tr'
                }
                sticky={true}
            />
        </ConfigProvider>
    )
}
