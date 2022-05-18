import React, { Fragment } from 'react'
import 'antd/dist/antd.css'
import './styles.css'
import { Button, Spin, Table, Tooltip } from 'antd'
import { ActionsColumnsType, IValue, TableSupplierFormPropsType } from 'types'
import { ReactComponent as AcceptIcon } from 'icons/accept.svg'
import { ReactComponent as CanselIcon } from 'icons/cancel.svg'
import { ReactComponent as QuestionIcon } from 'icons/question.svg'
import ruRU from 'antd/lib/locale-provider/ru_RU'
import { ConfigProvider } from 'antd'
import { uuidv4 } from 'modules/undersupply'
import { getColumnSearchProps, noWrapTitle } from 'modules/utils'
import { COLOR_GREEN_BUTTON } from 'const/constants'

export const TableSupplierForm: React.FC<TableSupplierFormPropsType> = (
    props
) => {
    const filterSearch = (input: any, record: any) => {
        return record.text.toUpperCase().includes(input.toUpperCase())
    }
    const filterList = (arrayValues: IValue[]) => {
        return arrayValues
            ? arrayValues.map((t: IValue) => ({ text: t.value, value: t.id }))
            : [{ text: <Spin size="small" spinning={true}></Spin> }]
    }

    function getColumns() {
        const commonColumns = [
            {
                title: 'ЗАКАЗ',
                children: [
                    {
                        title: noWrapTitle('Дата'),
                        dataIndex: 'orderDate',
                        key: 'orderDate',
                        align: 'left',
                        responsive: ['xs'],
                    },
                    {
                        title: noWrapTitle('Номер'),
                        dataIndex: 'orderNumber',
                        key: 'orderNumber',
                        align: 'left',
                        responsive: ['xs'],
                        ...getColumnSearchProps(
                            'orderNumber',
                            'по номеру заказа'
                        ),
                    },
                    {
                        title: noWrapTitle('Магазин'),
                        dataIndex: 'store',
                        key: 'store',
                        align: 'left',
                        responsive: ['xs'],
                        filters: filterList(props.stores),
                        filteredValue:
                            props.filteredValue && props.filteredValue.store,
                        filterSearch: (input: any, record: any) =>
                            filterSearch(input, record),
                        // ...getColumnSearchProps('store', 'по магазину'),
                    },
                ],
            },
            {
                title: 'ТТН',
                dataIndex: 'ttnNumber',
                key: 'ttnNumber',
                align: 'left',
                width: 70,
                ...getColumnSearchProps('ttnNumber', 'по номеру ТТН'),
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
                        sorter: false,

                        ...getColumnSearchProps('code', 'по коду'),
                    },
                    {
                        title: noWrapTitle('Наименование'),
                        dataIndex: 'name',
                        key: 'name',
                        align: 'left',
                        sorter: true,
                        sortOrder:
                            props.sortInfo &&
                            props.sortInfo.columnKey === 'name' &&
                            props.sortInfo.order,
                        ...getColumnSearchProps('name', 'по наименованию'),
                    },
                    {
                        title: noWrapTitle('Производитель'),
                        dataIndex: 'producer',
                        key: 'producer',
                        align: 'left',
                        className: 'min-width',
                        filters: filterList(props.availableProducers),
                        filteredValue:
                            props.filteredValue && props.filteredValue.producer,
                        filterSearch: (input: any, record: any) =>
                            filterSearch(input, record),
                    },
                ],
            },
            {
                title: 'ОСТАТОК',
                children: [
                    {
                        title: noWrapTitle('Кол-во'),
                        dataIndex: 'quantity',
                        key: 'quantity',
                        align: 'right',
                        width: 70,
                        responsive: ['xs'],
                    },
                    {
                        title: noWrapTitle('Сумма'),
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
                                        // ghost={true}
                                        style={columnProps.style}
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
                style: {
                    backgroundColor: COLOR_GREEN_BUTTON,
                    color: 'white',
                }
            },
            reject: {
                name: 'Оспорить',
                responsive: ['xs'],
                icon: <CanselIcon />,                
                style: {
                    backgroundColor: '#828282',
                    color: 'white',
                }
            },
            investigation: {
                name: 'Выяснение причин',
                responsive: ['xs'],
                icon: <QuestionIcon />,                
                style: {
                    backgroundColor: '#fff500',
                    color: 'white',
                }
            },
        }
    }

    const columns = getColumns()

    return (
        <ConfigProvider locale={ruRU}>
            <Table
                className="undersupply-table"
                id="undersupply-table"
                // @ts-ignore
                columns={columns}
                dataSource={props.tableContent.orders}
                bordered
                size="small"
                onChange={props.handleChange}
                pagination={{
                    current: props.currentPage,
                    position: ['bottomRight'],
                    responsive: true,
                    showSizeChanger: true,
                    hideOnSinglePage: true,
                    total: props.totalPages,
                    pageSize: props.pageSize,
                    onShowSizeChange: (current, size) =>
                        props.setPageSize(size),
                }}
                scroll={{ x: 'max-content', y: props.scroll }}
                rowClassName={(record, index) =>
                    index % 2 === 0 ? 'table-row-light' : 'table-row-dark'
                }
            />
        </ConfigProvider>
    )
}
