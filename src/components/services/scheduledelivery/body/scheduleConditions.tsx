import 'antd/dist/antd.css'
import './stylesConditions.css'
import { Button, Input, Space, Table } from 'antd'
import { SearchOutlined } from '@ant-design/icons'
import { IScheduleDeliveryWaresGroup, TableScheduleConditionsFormPropsType } from 'types'
import ruRU from 'antd/lib/locale-provider/ru_RU'
import { ConfigProvider } from 'antd'
import { useEffect, useState } from 'react'

function TableScheduleConditions(props: TableScheduleConditionsFormPropsType) {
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
        //@ts-ignore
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
                title: 'Формат магазина',
                // title: <div>Формат магазина</div>,
                dataIndex: 'arrFormats',
                key: 'arrFormats',
                align: 'left',
                fixed: 'left',
                // width: 500,
                render: (arrFormats:string[]) => {   
                    return<span>
                        {arrFormats.map((i:string) => 
                        <span key={i}>{i} <br/></span>
                        )}
                    </span>
                },
                //@ts-ignore
                // sorter: (a, b) => a.arrFormats.localeCompare(b.shop),
                ...getColumnSearchProps('arrFormats', 'по форматам'),
            },
            {
                title: 'Город',
                dataIndex: 'arrCities',
                key: 'arrCities',
                align: 'left',
                fixed: 'left',
                // width: 500,
                render: (arrCities:string[]) => {   
                    return<span>
                        {arrCities.map((i:string) => 
                        <span key={i}>{i} <br/></span>
                        )}
                    </span>
                },
                ...getColumnSearchProps('arrCities', 'по городам'),
            },
            {
                title: 'Магазин',
                dataIndex: 'arrShops',
                key: 'arrShops',
                align: 'left',
                fixed: 'left',
                // width: 300,
                // textWrap : 'word-break' , 
                render: (arrShops:string[]) => {   
                    return<span>
                        {arrShops.map((i:string) => 
                        <span key={i}>{i} <br/></span>
                        )}
                    </span>
                },
                ...getColumnSearchProps('arrShops', 'по магазинам'),
            },
            {
                title: 'Товарная группа',
                dataIndex: 'waresGroups',
                key: 'waresGroups',
                align: 'left',
                // fixed: 'left',
                width: 200,
                render: (waresGroups:IScheduleDeliveryWaresGroup[]) => {   
                    return<span>
                        {waresGroups.map((i:IScheduleDeliveryWaresGroup) => 
                        <span key={i.id}>{i.value} <br/></span>
                        )}
                    </span>
                },
                ...getColumnSearchProps('waresGroups', 'по товарным группам'),
            },
            {
                title: 'Производитель',
                dataIndex: 'producers',
                key: 'producers',
                align: 'left',
                width: 160,
                //@ts-ignore
                render: (producers:string[]) => {   
                    return<span>
                        {producers.map((i:string) => 
                        <span key={i}>{i} <br/></span>
                        )}
                    </span>
                },
                ...getColumnSearchProps('producer', 'по производителям'),
            },
            {
                title: 'Периодичность поставки',
                dataIndex: 'periodicity',
                key: 'periodicity',
                align: 'left',
                width: 140,
            },
            {
                title: 'Выходные дни для заказа',
                dataIndex: 'weekendsOrder',
                key: 'weekendsOrder',
                align: 'left',
                width: 110,
            },
            {
                title: 'Время заказа, до',
                dataIndex: 'timeOrder',
                key: 'timeOrder',
                align: 'left',
                width: 100,
            },
            {
                title: 'Способ отправки',
                dataIndex: 'sending',
                key: 'sending',
                align: 'left',
                width: 100,
                //@ts-ignore
                sorter: (a, b) => a.sending.localeCompare(b.sending),
                ...getColumnSearchProps('sending', 'по способам отправки'),
            },
            {
                title: 'Срок поставки, дн',
                dataIndex: 'countDaysDelivery',
                key: 'countDaysDelivery',
                align: 'left',
                width: 100,
                sorter: {
                //@ts-ignore
                    compare: (a, b) => a.countDaysDelivery - b.countDaysDelivery,
                    multiple: 3,
                },
            },
            {
                title: <span>Дни <br/> поставки</span>,
                dataIndex: 'dayDelivery',
                key: 'dayDelivery',
                align: 'left',
                width: 110,
            },
            {
                // title: <div ref={props.myRef}>Выходные дни для отгрузки</div>,
                title: 'Выходные дни для отгрузки',
                dataIndex: 'weekendsDelivery',
                key: 'weekendsDelivery',
                align: 'left',
                width: 110,
            }
        ]

        return commonColumns
    }
    const [scroll, setScroll] = useState(0);
    
    useEffect(() => {
        let hgScroll = props.getHeightSCroll('schedule-conditions-table')  
        setScroll(hgScroll)
    })
    
    const columns = getColumns()

    return (
        <ConfigProvider locale={ruRU}>
            <Table
                id="schedule-conditions-table"
                loading={props.loading}
                //@ts-ignore
                columns={columns}
                dataSource={props.tableContent}
                bordered
                size={"small"}
                // pagination={{ position: ['bottomRight'], responsive: true }}
                pagination={false}
                scroll={{ x: 'max-content', y: scroll }} 
                // scroll={{ y: scroll }} 
                rowClassName={(record, index) =>
                    index % 2 === 0 ? 'table-row-light' : 'table-row-dark'
                }
            />
        </ConfigProvider>
    )
}

export default TableScheduleConditions
