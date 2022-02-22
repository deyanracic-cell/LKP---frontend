import React, { Fragment, useEffect, useState } from 'react'
import 'antd/dist/antd.css'
import './styles.css'
import { Button, Input, Space, Table, Tooltip } from 'antd'
import { SearchOutlined } from '@ant-design/icons'
import { ActionsColumnsType, TableSupplierFormPropsType } from 'types'
import { ReactComponent as AcceptIcon } from 'icons/accept.svg'
import { ReactComponent as CanselIcon } from 'icons/cancel.svg'
import { ReactComponent as QuestionIcon } from 'icons/question.svg'
import ruRU from 'antd/lib/locale-provider/ru_RU'
import { ConfigProvider } from 'antd'
import { uuidv4 } from 'modules/undersupply'

function TableSupplierForm(props: TableSupplierFormPropsType) {
    let searchInput: any

    const getColumnSearchProps = (dataIndex: string) => ({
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
                    placeholder={`Поиск ${dataIndex}`}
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
                title: 'ЗАКАЗ',
                children: [
                    {
                        title: 'Дата',
                        dataIndex: 'orderDate',
                        key: 'orderDate',
                        align: 'left',
                        responsive: ['xs'],
                        ...getColumnSearchProps('orderDate'),
                    },
                    {
                        title: 'Номер',
                        dataIndex: 'orderNumber',
                        key: 'orderNumber',
                        align: 'left',
                        responsive: ['xs'],
                        ...getColumnSearchProps('orderNumber'),
                    },
                    {
                        title: 'Магазин',
                        dataIndex: 'shop',
                        key: 'shop',
                        align: 'left',
                        responsive: ['xs'],
                        ...getColumnSearchProps('shop'),
                    },
                ],
            },
            {
                title: 'ТТН',
                dataIndex: 'ttnNumber',
                key: 'ttnNumber',
                align: 'left',
                width: 70,
                ...getColumnSearchProps('ttnNumber'),
            },
            {
                title: 'ДАТА ПОСТУПЛЕНИЯ',
                width: 180,
                children: [
                    {
                        title: 'План',
                        dataIndex: 'receiptDatePlan',
                        key: 'receiptDatePlan',
                        align: 'left',
                        width: 90,
                        // responsive: ['xs'],
                    },
                    {
                        title: 'Факт',
                        dataIndex: 'receiptDateFact',
                        key: 'receiptDateFact',
                        align: 'left',
                        width: 90,
                        // responsive: ['xs'],
                    },
                ],
            },
            {
                title: 'НОМЕНКЛАТУРА',
                children: [
                    {
                        title: 'Код',
                        dataIndex: 'code',
                        key: 'code',
                        align: 'left',
                        responsive: ['xs'],
                        sorter: (a: { code: number }, b: { code: number }) =>
                            a.code - b.code,
                        ...getColumnSearchProps('code'),
                    },
                    {
                        title: 'Наименование',
                        dataIndex: 'name',
                        key: 'name',
                        align: 'left',
                        // @ts-ignore
                        sorter: (a, b) => a.name - b.name,
                        ...getColumnSearchProps('name'),
                    },
                    {
                        title: 'Производитель',
                        dataIndex: 'manufacturer',
                        key: 'manufacturer',
                        align: 'left',
                        ...getColumnSearchProps('manufacturer'),
                    },
                ],
            },
            {
                title: 'ОСТАТОК',
                children: [
                    {
                        title: 'Кол-во',
                        dataIndex: 'quantity',
                        key: 'quantity',
                        align: 'right',
                        width: 70,
                        responsive: ['xs'],
                    },
                    {
                        title: 'Сумма',
                        dataIndex: 'sum',
                        key: 'sum',
                        align: 'right',
                        responsive: ['xs'],
                    },
                ],
            },
        ]

        if (props.actionComposition.length > 0) {
            const columnsProps = getColumnsProps()
            let actionsColumns: ActionsColumnsType[] = []
            actionsColumns.push({
                key: 'gre',
                responsive: ['xs'],
                align: 'center',
                render: (row) => {
                    const actionElement: JSX.Element[] =
                        props.actionComposition.map((action: string) => {
                            // @ts-ignore
                            let columnProps = columnsProps[action]
                            return (
                                <Tooltip
                                    title={columnProps.name}
                                    key={uuidv4()}
                                >
                                    {' '}
                                    <Button
                                        className="button-action"
                                        icon={columnProps.icon}
                                        ghost={true}
                                        shape="circle"
                                        onClick={() => {
                                            props.handleActionOnClick(
                                                row,
                                                action
                                            )
                                        }}
                                    />
                                </Tooltip>
                            )
                        })
                    return <Fragment>{actionElement}</Fragment>
                },
            })

            commonColumns.push({
                title: 'Действие',
                align: 'center',
                // @ts-ignore
                children: actionsColumns,
            })
        }

        return commonColumns
    }

    function getColumnsProps() {
        return {
            accept: {
                name: 'Подтвердить',
                responsive: ['xs'],
                icon: <AcceptIcon />,
            },
            reject: {
                name: 'Оспорить',
                responsive: ['xs'],
                icon: <CanselIcon />,
            },
            investigation: {
                name: 'Выяснение причин',
                responsive: ['xs'],
                icon: <QuestionIcon />,
            },
        }
    }

    const columns = getColumns()
    const [scroll, setScroll] = useState(0)
    const [pageSize, setPageSize] = useState(10)

    useEffect(() => {
        let divCom = document.getElementsByClassName('a-content')[0]
        let divTbl = document.getElementById('undersupply-table')
        let yTblHead = 0
        let yDivComm = 0
        let divTr
        if (divTbl) {
            yTblHead = divTbl
                .getElementsByClassName('ant-table-thead')[0]
                .getBoundingClientRect().bottom
            divTr = divTbl.getElementsByClassName('ant-table-row')
        }
        if (divCom) {
            yDivComm = divCom.getBoundingClientRect().bottom
        }
        let heightScroll = yDivComm - yTblHead - 56
        setScroll(heightScroll)
        if (divTr && divTr?.length) {
            let hTr = divTr[0].clientHeight
            setPageSize(Math.floor((heightScroll - 10) / hTr))
        }
    })

    return (
        <ConfigProvider locale={ruRU}>
            <Table
                className="undersupply-table"
                id="undersupply-table"
                // @ts-ignore
                columns={columns}
                // @ts-ignore
                dataSource={props.tableContent}
                bordered
                size="small"
                pagination={{
                    position: ['bottomRight'],
                    responsive: true,
                    hideOnSinglePage: true,
                    pageSize: pageSize,
                }}
                scroll={{ x: 'max-content', y: scroll }}
                rowClassName={(record, index) =>
                    index % 2 === 0 ? 'table-row-light' : 'table-row-dark'
                }
            />
        </ConfigProvider>
    )
}

export default TableSupplierForm
