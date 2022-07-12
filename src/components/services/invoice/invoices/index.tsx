import React from 'react'
import './styles.css'
import { IInvoice, IInvoicesProps } from 'types/invoice'
import { ConfigProvider, Space, Spin, Table, Tag, Tooltip } from 'antd'
import ruRU from 'antd/lib/locale-provider/ru_RU'
import { IValue } from 'types'
import { filterSearch, noWrapTitle } from 'modules/utils'
import { InfoCircleOutlined } from '@ant-design/icons'
import { ReactComponent as ArrowRightIcon } from 'icons/arrow_right.svg'

export const Invoices: React.FC<IInvoicesProps> = (props: IInvoicesProps) => {
    const filterList = (arrayValues: IValue[]) => {
        return !props.invoicesFilters.loading && arrayValues
            ? arrayValues.map((t: IValue) => ({ text: t.value, value: t.id }))
            : [{ text: <Spin size="small" spinning={true}></Spin> }]
    }

    function getColumns() {
        const commonColumns = [
            {
                title: noWrapTitle('Дата'),
                dataIndex: 'date',
                key: 'date',
                align: 'left',
                className: 'min-width',
                sorter: true,
                sortOrder:
                    props.sortInfo &&
                    props.sortInfo.columnKey === 'date' &&
                    props.sortInfo.order,
                ellipsis: true,
            },
            {
                title: noWrapTitle('Дата ТТН'),
                dataIndex: 'supplierInvoiceDate',
                key: 'supplierInvoiceDate',
                align: 'left',
                className: 'min-width',
                sorter: true,
                sortOrder:
                    props.sortInfo &&
                    props.sortInfo.columnKey === 'supplierInvoiceDate' &&
                    props.sortInfo.order,
                ellipsis: true,
            },
            {
                title: noWrapTitle('Номер'),
                dataIndex: 'number',
                key: 'number',
                align: 'left',
                className: 'min-width',
                sorter: true,
                sortOrder:
                    props.sortInfo &&
                    props.sortInfo.columnKey === 'number' &&
                    props.sortInfo.order,
                ellipsis: true,
                render: (number: string, record: IInvoice) => {
                    return (
                        <a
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
                        </a>
                    )
                },
            },
            {
                title: noWrapTitle('Номер ТТН'),
                dataIndex: 'supplierInvoiceNumber',
                key: 'supplierInvoiceNumber',
                align: 'left',
                className: 'min-width',
                sorter: true,
                sortOrder:
                    props.sortInfo &&
                    props.sortInfo.columnKey === 'supplierInvoiceNumber' &&
                    props.sortInfo.order,
                ellipsis: true,
            },
            {
                title: noWrapTitle('Организация'),
                dataIndex: 'firm',
                key: 'firm',
                align: 'left',
                className: 'min-width',
                sorter: true,
                sortOrder:
                    props.sortInfo &&
                    props.sortInfo.columnKey === 'firm' &&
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
                key: 'city',
                align: 'left',
                className: 'min-width',
                sorter: true,
                sortOrder:
                    props.sortInfo &&
                    props.sortInfo.columnKey === 'city' &&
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
                key: 'storeFormat',
                align: 'left',
                className: 'min-width',
                sorter: true,
                sortOrder:
                    props.sortInfo &&
                    props.sortInfo.columnKey === 'storeFormat' &&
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
                key: 'store',
                align: 'left',
                className: 'min-width',
                sorter: true,
                sortOrder:
                    props.sortInfo &&
                    props.sortInfo.columnKey === 'store' &&
                    props.sortInfo.order,
                filters: filterList(props.invoicesFilters.stores),
                filteredValue:
                    props.filteredValue && props.filteredValue['store'],
                filterSearch: (input: any, record: any) =>
                    filterSearch(input, record),
                ellipsis: true,
            },
            {
                title: noWrapTitle('Склад'),
                dataIndex: 'storage',
                key: 'storage',
                align: 'left',
                className: 'min-width',
                sorter: true,
                sortOrder:
                    props.sortInfo &&
                    props.sortInfo.columnKey === 'storage' &&
                    props.sortInfo.order,
                filters: filterList(props.invoicesFilters.storages),
                filteredValue:
                    props.filteredValue && props.filteredValue['storage'],
                filterSearch: (input: any, record: any) =>
                    filterSearch(input, record),
                ellipsis: true,
            },
            {
                title: noWrapTitle('Сумма'),
                dataIndex: 'sum',
                key: 'sum',
                align: 'right',
                className: 'min-width',
                ellipsis: true,
            },
            {
                title: noWrapTitle('Сумма НДС'),
                dataIndex: 'vatAmount',
                key: 'vatAmount',
                align: 'right',
                className: 'min-width',
                ellipsis: true,
            },
            {
                title: noWrapTitle('Сумма ТТН'),
                dataIndex: 'supplierInvoiceSum',
                key: 'supplierInvoiceSum',
                align: 'right',
                className: 'min-width',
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
                key: 'supplierInvoiceVatAmount',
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
                key: 'errors',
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
                key: 'status',
                align: 'left',
                className: 'min-width',
                sorter: true,
                sortOrder:
                    props.sortInfo &&
                    props.sortInfo.columnKey === 'status' &&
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
                key: 'paymentOrders',
                align: 'left',
                className: 'min-width',
                ellipsis: {
                  showTitle: true,
                },
                render: (
                    paymentOrders: string,
                    record: IInvoice
                ) => {
                    return <Tooltip placement="topLeft" title={<Space direction='vertical' size={1}>{paymentOrders.split(';')}</Space>}>
                        <div style={{width: 150, textOverflow: 'ellipsis', overflow: 'hidden'}}>
                            {paymentOrders}
                        </div>
                    </Tooltip>
                }
            },
            {
                title: noWrapTitle('Плательщик'),
                dataIndex: 'payer',
                key: 'payer',
                align: 'left',
                className: 'min-width',
                ellipsis: true,
            },
            {
                title: '',
                dataIndex: 'key',
                key: 'key',
                align: 'left',
                fixed:
                    props.createRegister || props.editRegister
                        ? 'right'
                        : false,
                render: (key: number, record: IInvoice) => {
                    return (
                        (props.createRegister || props.editRegister) && (
                            <a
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
                            </a>
                        )
                    )
                },
            },
        ]

        return commonColumns
    }

    const columns = getColumns()

    return (
        <ConfigProvider locale={ruRU}>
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
                    hideOnSinglePage: true,
                    size: 'small',
                    total: props.totalPages,
                    pageSize: props.pageSize,
                    onShowSizeChange: (current, size) =>
                        props.setPageSize(size),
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
                        ? props.selectedRowKeyForRegisterData.includes(
                              record.key
                          )
                            ? 'ant-table-row-selected'
                            : ''
                        : props.selectedRowKey === record.key
                        ? 'ant-table-row-selected'
                        : ''
                }
            />
        </ConfigProvider>
    )
}
