import 'antd/dist/antd.css'
import './styles.css'
import { Button, Input, Space, Table } from 'antd'
import { SearchOutlined } from '@ant-design/icons'
import { TableScheduleFormPropsType } from 'types'
import ruRU from 'antd/lib/locale-provider/ru_RU'
import { ConfigProvider } from 'antd'

function TableScheduleForm(props: TableScheduleFormPropsType) {
    let searchInput: any

    const getColumnSearchProps = (dataIndex: string, title: string) => ({
        // @ts-ignore
        filterDropdown: ({
            // @ts-ignore
            setSelectedKeys,
            // @ts-ignore
            selectedKeys,
            // @ts-ignore
            confirm,
            // @ts-ignore
            clearFilters,
        }) => (
            <div className="div-search">
                <Input
                    className="input-search"
                    ref={(node) => {
                        searchInput = node
                    }}
                    placeholder={`Поиск ${title}`}
                    value={selectedKeys[0]}
                    onChange={(e) =>
                        setSelectedKeys(e.target.value ? [e.target.value] : [])
                    }
                    onPressEnter={() =>
                        props.handleSearch(selectedKeys, confirm, dataIndex)
                    }
                />
                <Space>
                    <Button
                        className="button-search"
                        type="primary"
                        onClick={() =>
                            props.handleSearch(selectedKeys, confirm, dataIndex)
                        }
                        icon={<SearchOutlined />}
                        size="small"
                    >
                        Поиск
                    </Button>
                    <Button
                        className="button-search"
                        onClick={() => props.handleReset(clearFilters)}
                        size="small"
                    >
                        Сбросить
                    </Button>
                </Space>
            </div>
        ),
        filterIcon: (filtered: boolean) => (
            <SearchOutlined
                className={filtered ? 'search-outlined' : undefined}
            />
        ),
        onFilter: (value: string, record: any) =>
            record[dataIndex]
                ? record[dataIndex]
                      .toString()
                      .toLowerCase()
                      .includes(value.toLowerCase())
                : '',
        onFilterDropdownVisibleChange: (visible: boolean) => {
            if (visible) {
                setTimeout(() => searchInput.select(), 100)
            }
        },
    })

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
                ...getColumnSearchProps('shop', 'Магазинов'),
            },
            ...props.columnsAdd
        ]

        return commonColumns
    }

    const columns = getColumns()

    function getTableScroll() {
        let divCom= document.getElementById('div-common')
        let hgScroll = 0
        if(divCom && divCom.getElementsByClassName("site-page-header") && divCom.getElementsByClassName("ant-table-thead"))
            hgScroll = divCom.clientHeight - divCom.getElementsByClassName("site-page-header")[0].clientHeight - divCom.getElementsByClassName("ant-table-thead")[0].clientHeight
        
        let height = `${hgScroll}px`
        return height
    }
    return (
        <ConfigProvider locale={ruRU}>
            <Table
                className="schedule-table"
                columns={columns}
                dataSource={props.tableContent}
                bordered
                // size="small"
                pagination={false}
                // pagination={{ position: ['bottomRight'], responsive: true }}
                scroll={{ x: 'max-content', y: getTableScroll() }} 
                rowClassName={(record, index) =>
                    index % 2 === 0 ? 'table-row-light schedule-tr' : 'table-row-dark schedule-tr'
                }
            />
        </ConfigProvider>
    )
}

export default TableScheduleForm
