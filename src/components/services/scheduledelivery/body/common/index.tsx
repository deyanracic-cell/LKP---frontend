import 'antd/dist/antd.css'
import './styles.css'
import './stylesSchdComm.css'
import { Table } from 'antd'
import { TableScheduleFormPropsType } from 'types'
import ruRU from 'antd/lib/locale-provider/ru_RU'
import { ConfigProvider } from 'antd'

function TableScheduleForm(props: TableScheduleFormPropsType) {
    function getColumns() {
        const commonColumns = [
            {
                title: 'Магазины',
                dataIndex: 'shop',
                key: 'shop',
                align: 'left',
                fixed: 'left',
                width: 500,
                //@ts-ignore
                sorter: (a, b) => a.shop.localeCompare(b.shop),
                // responsive: ['xs'],
                ...props.getColumnSearchProps('shop', 'Магазинов'),
            },
            ...props.columnsAdd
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
                // size="small"
                pagination={false}
                // pagination={{ position: ['bottomRight'], responsive: true }}
                scroll={{ x: 'max-content', y: props.scroll }} 
                rowClassName={(record, index) =>
                    index % 2 === 0 ? 'table-row-light schedule-tr' : 'table-row-dark schedule-tr'
                }
            />
        </ConfigProvider>
    )
}

export default TableScheduleForm
