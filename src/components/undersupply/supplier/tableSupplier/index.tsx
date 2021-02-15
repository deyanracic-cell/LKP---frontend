import React, {useEffect} from 'react';
import 'antd/dist/antd.css';
import {Button, Input, Space, Table} from 'antd';
import {ColumnsType} from "antd/es/table";
import {SearchOutlined} from "@ant-design/icons";

interface tableContentType {
    key: number
    orderDate: string
    orderNumber: string
    shop: string
    ttnNumber: string
    receiptDatePlan: string
    receiptDateFact: string
    name: string
    code: number
    manufacturer: string
    quantity: number
    sum: number
}

function TableSupplierForm(props: any) {

    let searchInput: any

    const getColumnSearchProps = (dataIndex: React.ReactText) => ({
        // @ts-ignore
        filterDropdown: ({setSelectedKeys, selectedKeys, confirm, clearFilters}) => (
            <div style={{padding: 8}}>
                <Input
                    ref={node => {
                        searchInput = node
                    }}
                    placeholder={`Search ${dataIndex}`}
                    value={selectedKeys[0]}
                    onChange={e => setSelectedKeys(e.target.value ? [e.target.value] : [])}
                    onPressEnter={() => props.handleSearch(selectedKeys, confirm, dataIndex)}
                    style={{width: 188, marginBottom: 8, display: 'block'}}
                />
                <Space>
                    <Button
                        type="primary"
                        onClick={() => props.handleSearch(selectedKeys, confirm, dataIndex)}
                        icon={<SearchOutlined/>}
                        size="small"
                        style={{width: 90}}
                    >
                        Search
                    </Button>
                    <Button onClick={() => props.handleReset(clearFilters)} size="small" style={{width: 90}}>
                        Reset
                    </Button>
                </Space>
            </div>
        ),
        filterIcon: (filtered: any) => <SearchOutlined style={{color: filtered ? '#1890ff' : undefined}}/>,
        onFilter: (value: any, record: any) =>
            record[dataIndex]
                ? record[dataIndex].toString().toLowerCase().includes(value.toLowerCase())
                : '',
        onFilterDropdownVisibleChange: (visible: any) => {
            if (visible) {
                setTimeout(() => searchInput.select(), 100)
            }
        },

    })

    function getColumns() {

        const commonColumns = [
            {
                title: 'Заказ',
                children: [
                    {
                        title: 'Дата',
                        width: 100,
                        dataIndex: 'orderDate',
                        key: 'orderDate',
                        align: 'left',
                        ...getColumnSearchProps('orderDate'),
                    },
                    {
                        title: 'Номер',
                        width: 100,
                        dataIndex: 'orderNumber',
                        key: 'orderNumber',
                        align: 'left',
                        ...getColumnSearchProps('orderNumber'),
                    },
                    {
                        title: 'Магазин',
                        dataIndex: 'shop',
                        key: 'shop',
                        width: 100,
                        align: 'left',
                        ...getColumnSearchProps('shop'),
                    }
                ]
            }
            ,
            {
                title: 'Номер ТТН',
                dataIndex: 'ttnNumber',
                key: 'ttnNumber',
                width: 120,
                align: 'left',
                ...getColumnSearchProps('ttnNumber'),
            },
            {
                title: 'Дата поступления',
                children: [
                    {
                        title: 'План',
                        dataIndex: 'receiptDatePlan',
                        key: 'receiptDatePlan',
                        width: 70,
                        align: 'left',
                    },
                    {
                        title: 'Факт',
                        dataIndex: 'receiptDateFact',
                        key: 'receiptDateFact',
                        width: 70,
                        align: 'left'
                    }
                ]
            },
            {
                title: 'Номенклатура',
                children: [
                    {
                        title: 'Код',
                        dataIndex: 'code',
                        key: 'code',
                        width: 50,
                        align: 'left',
                        sorter: (a: { code: number; }, b: { code: number; }) => a.code - b.code,
                        ...getColumnSearchProps('code'),
                    },
                    {
                        title: 'Наименование',
                        dataIndex: 'name',
                        key: 'name',
                        width: 250,
                        align: 'left',
                        // @ts-ignore
                        sorter: (a, b) => a.name - b.name,
                        ...getColumnSearchProps('name'),
                    },
                    {
                        title: 'Производитель',
                        dataIndex: 'manufacturer',
                        key: 'manufacturer',
                        width: 150,
                        align: 'left',
                        ...getColumnSearchProps('manufacturer'),
                    }
                ]
            },
            {
                title: 'Остаток',
                children: [
                    {
                        title: 'Количество',
                        dataIndex: 'quantity',
                        key: 'quantity',
                        width: 50,
                        align: 'right',
                    },
                    {
                        title: 'Сумма',
                        dataIndex: 'sum',
                        key: 'sum',
                        width: 50,
                        align: 'right',
                    }
                ]
            },
        ]

        if (props.actionComposition.length > 0) {
            const columnsProps = getColumnsProps();
            let actionsColumns: any = [];
            props.actionComposition.map((action: string) => {
                    // @ts-ignore
                    let columnProps = columnsProps[action];
                    actionsColumns.push(
                        {
                            key: action,
                            //fixed: 'right',
                            width: columnProps.width,
                            align: 'center',
                            render: (row: any) => <a onClick={() => {
                                props.handleActionOnClick(row, action)
                            }
                            }>{columnProps.name}</a>
                        },
                    )
                }
            )
            commonColumns.push({
                title: 'Действие',
                children: actionsColumns
            })
        }

        return commonColumns

    }

    function getColumnsProps() {
        return {
            accept: {
                name: 'Подтвердить',
                width: 100
            },
            reject: {
                name: 'Оспорить',
                width: 100
            },
            investigation: {
                name: 'Выяснение причин',
                width: 150
            }
        }
    }

    const columns2 = getColumns()

    return (
        <Table
            // @ts-ignore
            columns={columns2}
            dataSource={props.tableContent}
            bordered
            size="small"
            pagination={{position: ['bottomRight'], responsive: true}}
        />
    )
}

export default TableSupplierForm;



