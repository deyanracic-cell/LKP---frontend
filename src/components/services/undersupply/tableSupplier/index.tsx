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
import { getColumnSearchProps } from 'modules/utils'

export const TableSupplierForm: React.FC<TableSupplierFormPropsType> = (
    props
) => {
    const filterSearch = (input:any, record:any) => {
        return record.text.toUpperCase().indexOf(input.toUpperCase()) > -1
    }
    const filterList = (arrayValues: IValue[]) => {
        return arrayValues ? 
                    arrayValues.map((t: IValue) => ({text: t.value, value: t.id})) : 
                    [{text:<Spin size="small" spinning={true}></Spin>}]
    }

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
                    },
                    {
                        title: 'Номер',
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
                        title: 'Магазин',
                        dataIndex: 'shop',
                        key: 'shop',
                        align: 'left',
                        responsive: ['xs'],
                        filters: filterList(props.shops),
                        filteredValue: props.filteredValue && props.filteredValue.shop,
                        filterSearch:(input:any, record:any) =>filterSearch(input, record),
                        // ...getColumnSearchProps('shop', 'по магазину'),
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
                        sorter: true,
                        sortOrder:
                            props.sortInfo &&
                            props.sortInfo.columnKey === 'code' &&
                            props.sortInfo.order,
                        ...getColumnSearchProps(
                            'code',
                            'по производителю'
                        ),
                    },
                    {
                        title: 'Наименование',
                        dataIndex: 'name',
                        key: 'name',
                        align: 'left',
                        sorter: true,
                        sortOrder:
                            props.sortInfo &&
                            props.sortInfo.columnKey === 'name' &&
                            props.sortInfo.order,
                        ...getColumnSearchProps(
                            'name',
                            'по производителю'
                        ),
                    },
                    {
                        title: 'Производитель',
                        dataIndex: 'manufacturer',
                        key: 'manufacturer',
                        align: 'left',
                        filters: filterList(props.availableProducers),
                        filteredValue: props.filteredValue && props.filteredValue.manufacturer,
                        filterSearch:(input:any, record:any) =>filterSearch(input, record),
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
