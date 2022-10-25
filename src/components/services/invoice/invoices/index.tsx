import React from 'react'
import './styles.css'
import { IInvoice, IInvoicesProps } from 'types/invoice'
import { Button, Space, Spin, Table, Tag, Tooltip } from 'antd'
import { IValue } from 'types'
import { filterSearch, getColumnSearchProps, noWrapTitle } from 'modules/utils'
import { InfoCircleOutlined } from '@ant-design/icons'
import { ReactComponent as ArrowRightIcon } from 'icons/arrow_right.svg'
import { ReactComponent as CheckAllIcon } from 'icons/check-all.svg'
import { SearchOutlined } from '@ant-design/icons'

export const Invoices: React.FC<IInvoicesProps> = (props: IInvoicesProps) => {
    const filterList = (arrayValues: IValue[]) => {
        return !props.invoicesFilters.loading && arrayValues
            ? arrayValues.map((t: IValue) => ({ text: t.value, value: t.id }))
            : [{ text: <Spin size="small" spinning={true}></Spin> }]
    }

    function getColumns() {
        const commonColumns = [
            {
                title: noWrapTitle('Дата заказа'),
                dataIndex: 'orderDate',
                align: 'left',
                className: 'min-width',
                sorter: true,
                sortOrder:
                    props.sortInfo &&
                    props.sortInfo.field === 'orderDate' &&
                    props.sortInfo.order,
                ellipsis: true,
            },
            {
                title: noWrapTitle('Номер заказа'),
                dataIndex: 'orderNumber',
                align: 'left',
                className: 'min-width',
                sorter: true,
                sortOrder:
                    props.sortInfo &&
                    props.sortInfo.field === 'orderNumber' &&
                    props.sortInfo.order,
                ellipsis: true,
                ...getColumnSearchProps(
                    'orderNumber',
                    'по номеру заказа',
                    props.confirmSearch
                ),
                filterIcon: (filtered: boolean) => (
                    <SearchOutlined
                        className={
                            props.textSearchFilter &&
                            props.textSearchFilter.orderNumber
                                ? 'search-outlined'
                                : undefined
                        }
                    />
                ),
            },
            {
                title: noWrapTitle('Дата ПН'),
                dataIndex: 'date',
                align: 'left',
                className: 'min-width',
                sorter: true,
                sortOrder:
                    props.sortInfo &&
                    props.sortInfo.field === 'date' &&
                    props.sortInfo.order,
                ellipsis: true,
            },
            {
                title: noWrapTitle('Номер ПН'),
                dataIndex: 'number',
                align: 'left',
                className: 'min-width',
                sorter: true,
                sortOrder:
                    props.sortInfo &&
                    props.sortInfo.field === 'number' &&
                    props.sortInfo.order,
                ellipsis: true,

                ...getColumnSearchProps(
                    'number',
                    'по номеру ПН',
                    props.confirmSearch
                ),
                filterIcon: (filtered: boolean) => (
                    <SearchOutlined
                        className={
                            props.textSearchFilter &&
                            props.textSearchFilter.number
                                ? 'search-outlined'
                                : undefined
                        }
                    />
                ),

                render: (number: string, record: IInvoice) => {
                    return (
                        <Button
                            type="link"
                            size="small"
                            style={{ padding: 0 }}
                            onClick={(event) => {
                                // If you don't want click extra trigger collapse, you can prevent this:
                                event.stopPropagation()
                                props.rowInfoClick(record)
                            }}
                        >
                            <Space>
                                {number}
                                {<InfoCircleOutlined />}
                            </Space>
                        </Button>
                    )
                },
            },
            {
                title: noWrapTitle('Дата ТТН'),
                dataIndex: 'supplierInvoiceDate',
                align: 'left',
                className: 'min-width',
                sorter: true,
                sortOrder:
                    props.sortInfo &&
                    props.sortInfo.field === 'supplierInvoiceDate' &&
                    props.sortInfo.order,
                ellipsis: true,
            },
            {
                title: noWrapTitle('Номер ТТН'),
                dataIndex: 'supplierInvoiceNumber',
                align: 'left',
                className: 'min-width',
                sorter: true,
                sortOrder:
                    props.sortInfo &&
                    props.sortInfo.field === 'supplierInvoiceNumber' &&
                    props.sortInfo.order,
                ellipsis: true,

                ...getColumnSearchProps(
                    'supplierInvoiceNumber',
                    'по номеру ТТН',
                    props.confirmSearch
                ),
                filterIcon: (filtered: boolean) => (
                    <SearchOutlined
                        className={
                            props.textSearchFilter &&
                            props.textSearchFilter.supplierInvoiceNumber
                                ? 'search-outlined'
                                : undefined
                        }
                    />
                ),
            },
            {
                title: noWrapTitle('Организация'),
                dataIndex: 'firm',
                align: 'left',
                className: 'min-width',
                sorter: true,
                sortOrder:
                    props.sortInfo &&
                    props.sortInfo.field === 'firm' &&
                    props.sortInfo.order,
                filters: filterList(props.invoicesFilters.firms),
                filteredValue:
                    props.filteredValue && props.filteredValue['firm'],
                filterSearch: (input: any, record: any) =>
                    filterSearch(input, record),
                ellipsis: true,
            },
            {
                title: noWrapTitle('Город'),
                dataIndex: 'city',
                align: 'left',
                className: 'min-width',
                sorter: true,
                sortOrder:
                    props.sortInfo &&
                    props.sortInfo.field === 'city' &&
                    props.sortInfo.order,
                filters: filterList(props.invoicesFilters.cities),
                filteredValue: props.filteredValue && props.filteredValue.city,
                filterSearch: (input: any, record: any) =>
                    filterSearch(input, record),
                ellipsis: true,
            },
            {
                title: noWrapTitle('Формат'),
                dataIndex: 'storeFormat',
                align: 'left',
                className: 'min-width',
                sorter: true,
                sortOrder:
                    props.sortInfo &&
                    props.sortInfo.field === 'storeFormat' &&
                    props.sortInfo.order,
                filters: filterList(props.invoicesFilters.storeFormats),
                filteredValue:
                    props.filteredValue && props.filteredValue['storeFormat'],
                filterSearch: (input: any, record: any) =>
                    filterSearch(input, record),
                ellipsis: true,
            },
            {
                title: noWrapTitle('Магазин'),
                dataIndex: 'store',
                align: 'left',
                className: 'min-width',
                sorter: true,
                sortOrder:
                    props.sortInfo &&
                    props.sortInfo.field === 'store' &&
                    props.sortInfo.order,
                filters: filterList(props.invoicesFilters.stores),
                filteredValue:
                    props.filteredValue && props.filteredValue['store'],
                filterSearch: (input: any, record: any) =>
                    filterSearch(input, record),
                ellipsis: true,
            },
            // {
            //   title: noWrapTitle("Склад"),
            //   dataIndex: "storage",
            //   align: "left",
            //   className: "min-width",
            //   sorter: true,
            //   sortOrder:
            //     props.sortInfo &&
            //     props.sortInfo.field === "storage" &&
            //     props.sortInfo.order,
            //   filters: filterList(props.invoicesFilters.storages),
            //   filteredValue: props.filteredValue && props.filteredValue["storage"],
            //   filterSearch: (input: any, record: any) => filterSearch(input, record),
            //   ellipsis: true,
            // },
            {
                title: noWrapTitle('Сумма'),
                dataIndex: 'sum',
                align: 'right',
                className: 'min-width',
                ellipsis: true,
                ...getColumnSearchProps(
                    'sum',
                    'по сумме',
                    props.confirmSearch,
                    'number'
                ),
                filterIcon: (filtered: boolean) => (
                    <SearchOutlined
                        className={
                            props.textSearchFilter && props.textSearchFilter.sum
                                ? 'search-outlined'
                                : undefined
                        }
                    />
                ),
            },
            {
                title: noWrapTitle('Сумма НДС'),
                dataIndex: 'vatAmount',
                align: 'right',
                className: 'min-width',
                ellipsis: true,
            },
            {
                title: noWrapTitle('Сумма ТТН'),
                dataIndex: 'supplierInvoiceSum',
                align: 'right',
                className: 'min-width',
                ...getColumnSearchProps(
                    'supplierInvoiceSum',
                    'по сумме ТТН',
                    props.confirmSearch,
                    'number'
                ),
                filterIcon: (filtered: boolean) => (
                    <SearchOutlined
                        className={
                            props.textSearchFilter &&
                            props.textSearchFilter.supplierInvoiceSum
                                ? 'search-outlined'
                                : undefined
                        }
                    />
                ),
                render: (supplierInvoiceSum: number, record: IInvoice) => {
                    let key = 'sum_ttn_' + record.id
                    let color =
                        supplierInvoiceSum && supplierInvoiceSum !== record.sum
                            ? 'error'
                            : 'default'
                    return (
                        <Tag color={color} key={key}>
                            {supplierInvoiceSum}
                        </Tag>
                    )
                },
                ellipsis: true,
            },
            {
                title: noWrapTitle('НДС ТТН'),
                dataIndex: 'supplierInvoiceVatAmount',
                align: 'right',
                className: 'min-width',
                render: (
                    supplierInvoiceVatAmount: number,
                    record: IInvoice
                ) => {
                    let key = 'ndc_ttn_' + record.id
                    let color =
                        supplierInvoiceVatAmount &&
                        supplierInvoiceVatAmount !== record.vatAmount
                            ? 'error'
                            : 'default'
                    return (
                        <Tag color={color} key={key}>
                            {supplierInvoiceVatAmount}
                        </Tag>
                    )
                },
                ellipsis: true,
            },
            {
                title: noWrapTitle('Категория ошибки'),
                dataIndex: 'errors',
                align: 'left',
                className: 'min-width',
                filters: filterList(props.invoicesFilters.errors),
                filteredValue:
                    props.filteredValue && props.filteredValue['errors'],
                filterSearch: (input: any, record: any) =>
                    filterSearch(input, record),
                ellipsis: true,
            },
            {
                title: noWrapTitle('Статус'),
                dataIndex: 'status',
                align: 'left',
                className: 'min-width',
                sorter: true,
                sortOrder:
                    props.sortInfo &&
                    props.sortInfo.field === 'status' &&
                    props.sortInfo.order,
                filters: filterList(props.invoicesFilters.statuses),
                filteredValue:
                    props.filteredValue && props.filteredValue['status'],
                filterSearch: (input: any, record: any) =>
                    filterSearch(input, record),
                ellipsis: true,
            },
            {
                title: noWrapTitle('Номера ПП'),
                dataIndex: 'paymentOrders',
                align: 'left',
                className: 'min-width',
                ellipsis: {
                    showTitle: true,
                },
                render: (paymentOrders: string, record: IInvoice) => {
                    return (
                        <Tooltip
                            placement="topLeft"
                            title={
                                <Space direction="vertical" size={1}>
                                    {paymentOrders.split(';')}
                                </Space>
                            }
                        >
                            <div
                                style={{
                                    width: 150,
                                    textOverflow: 'ellipsis',
                                    overflow: 'hidden',
                                }}
                            >
                                {paymentOrders}
                            </div>
                        </Tooltip>
                    )
                },
            },
            {
                title: noWrapTitle('Плательщик'),
                dataIndex: 'payer',
                align: 'left',
                className: 'min-width',
                ellipsis: true,
            },
            {
                title:
                    (props.createRegister || props.editRegister) &&
                    props.invoices.length ? (
                        <Button
                            title="Выбрать все на странице"
                            type="primary"
                            size="small"
                            style={{ padding: 0 }}
                            icon={
                                <CheckAllIcon
                                    style={{
                                        verticalAlign: 'inherit',
                                        fill: 'white',
                                    }}
                                />
                            }
                            onClick={props.checkAllRow}
                        />
                    ) : (
                        ''
                    ),
                dataIndex: 'key',
                align: 'left',
                fixed:
                    props.createRegister || props.editRegister
                        ? 'right'
                        : false,
                render: (key: number, record: IInvoice) => {
                    return (
                        (props.createRegister || props.editRegister) && (
                            <Button
                                type="link"
                                size="small"
                                style={{ padding: 0 }}
                                onClick={(event) => {
                                    // If you don't want click extra trigger collapse, you can prevent this:
                                    event.stopPropagation()
                                    props.rowOnDoubleClick(record)
                                }}
                            >
                                <ArrowRightIcon
                                    style={{
                                        color: 'var(--COLOR_PRIMARY_BUTTON)',
                                        height: '12px',
                                        strokeWidth: 200,
                                    }}
                                />
                            </Button>
                        )
                    )
                },
            },
        ]

        return commonColumns
    }

    const columns = getColumns()
    const arrPageSize = () => {
        const uniqueNames = new Set([
            props.defaultPageSize,
            10,
            20,
            50,
            props.totalPages,
        ])
        return Array.from(uniqueNames).sort((a: number, b: number) => a - b)
    }

    return (
        <Table
            id="invoice-table"
            loading={props.loading}
            //@ts-ignore
            columns={columns}
            dataSource={props.invoices}
            bordered
            size={'small'}
            onChange={props.handleChange}
            pagination={{
                current: props.currentPage,
                position: ['bottomRight'],
                showSizeChanger: true,
                hideOnSinglePage: false,
                size: 'small',
                total: props.totalPages,
                pageSize: props.pageSize,
                pageSizeOptions: arrPageSize(),
                // pageSizeOptions: [props.pageSize, "Все"],
                onShowSizeChange: (current, size) => {
                    props.setPageSize(size)
                },
            }}
            scroll={{ x: 'max-content', y: props.scroll }}
            onRow={(record, rowIndex) => {
                return {
                    onClick: (event) => {
                        props.rowOnClick(record, rowIndex as number)
                    }, // click row
                    //   onDoubleClick: event => {props.rowOnDoubleClick(record, rowIndex as number)}, // click row
                }
            }}
            rowClassName={(record, index) =>
                props.createRegister || props.editRegister
                    ? props.selectedRowKeyForRegisterData.includes(record.key)
                        ? 'ant-table-row-selected'
                        : ''
                    : props.selectedRowKey === record.key
                    ? 'ant-table-row-selected'
                    : ''
            }
        />
    )
}
