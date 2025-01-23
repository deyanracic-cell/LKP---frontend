/* eslint-disable */

import React from "react"
import "./styles.css"
import { IInvoicesProps } from "types/invoice"
import { Button, Space, Spin, Table, Tag, Tooltip } from "antd"
import { IValue } from "types"
import { filterSearch, getColumnSearchProps, noWrapTitle } from "modules/utils"
import { InfoCircleOutlined } from "@ant-design/icons"
import { ReactComponent as ArrowRightIcon } from "icons/arrow_right.svg"
import { ReactComponent as InfoIcon } from "../../../../icons/info-icon.svg"
import { IInvoicesResponse } from "api/invoice/types"
import { ReactComponent as CheckAllIcon } from "icons/check-all.svg"
import { SearchOutlined } from "@ant-design/icons"

export const Invoices: React.FC<IInvoicesProps> = (props: IInvoicesProps) => {
    const filterList = (arrayValues: IValue[] | undefined) => {
        return !props.invoicesFiltersLoading && arrayValues
            ? arrayValues.map((t: IValue) => ({ text: t.value, value: t.id }))
            : [{ text: <Spin size="small" spinning={true}></Spin> }]
    }

    function getColumns() {
        const commonColumns = [
            {
                title: <p className="Invoices__headerTitle">Дата заказа</p>,
                dataIndex: "orderDate",
                align: "left",
                className: "min-width",
                sorter: true,
                sortOrder:
                    props.sortInfo &&
                    props.sortInfo.field === "orderDate" &&
                    props.sortInfo.order,
                ellipsis: true,
                render: (value: string) => {
                    return <p className="Invoices__cellText">{value}</p>
                },
            },
            {
                title: <p className="Invoices__headerTitle">Номер заказа</p>,
                dataIndex: "orderNumber",
                align: "left",
                className: "min-width",
                sorter: true,
                sortOrder:
                    props.sortInfo &&
                    props.sortInfo.field === "orderNumber" &&
                    props.sortInfo.order,
                ellipsis: true,
                render: (value: string) => {
                    return <p className="Invoices__cellText">{value}</p>
                },
                ...getColumnSearchProps(
                    "orderNumber",
                    "по номеру заказа",
                    props.confirmSearch
                ),
                filterIcon: (filtered: boolean) => (
                    <SearchOutlined
                        className={
                            props.textSearchFilter &&
                            props.textSearchFilter.orderNumber
                                ? "search-outlined"
                                : undefined
                        }
                        rev={undefined}
                    />
                ),
            },
            {
                title: <p className="Invoices__headerTitle">Дата ПН</p>,
                dataIndex: "date",
                align: "left",
                className: "min-width",
                sorter: true,
                sortOrder:
                    props.sortInfo &&
                    props.sortInfo.field === "date" &&
                    props.sortInfo.order,
                ellipsis: true,
                render: (value: string) => {
                    return <p className="Invoices__cellText">{value}</p>
                },
            },
            {
                title: <p className="Invoices__headerTitle">Номер ПН</p>,
                dataIndex: "number",
                align: "left",
                className: "min-width",
                sorter: true,
                sortOrder:
                    props.sortInfo &&
                    props.sortInfo.field === "number" &&
                    props.sortInfo.order,
                ellipsis: true,
                ...getColumnSearchProps(
                    "number",
                    "по номеру ПН",
                    props.confirmSearch
                ),
                filterIcon: (filtered: boolean) => (
                    <SearchOutlined
                        className={
                            props.textSearchFilter &&
                            props.textSearchFilter.number
                                ? "search-outlined"
                                : undefined
                        }
                        rev={undefined}
                    />
                ),
                render: (number: string, record: IInvoicesResponse) => {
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
                                <p className="Invoices__cellText">{number}</p>
                                {/* {<InfoCircleOutlined rev={undefined} />} */}
                                <InfoIcon className="Invoices__infoIcon" />
                            </Space>
                        </Button>
                    )
                },
            },
            {
                title: <p className="Invoices__headerTitle">Дата ТТН</p>,
                dataIndex: "supplierInvoiceDate",
                align: "left",
                className: "min-width",
                sorter: true,
                sortOrder:
                    props.sortInfo &&
                    props.sortInfo.field === "supplierInvoiceDate" &&
                    props.sortInfo.order,
                ellipsis: true,
                render: (value: string) => {
                    return <p className="Invoices__cellText">{value}</p>
                },
            },
            {
                title: <p className="Invoices__headerTitle">Номер ТТН</p>,
                dataIndex: "supplierInvoiceNumber",
                align: "left",
                className: "min-width",
                sorter: true,
                sortOrder:
                    props.sortInfo &&
                    props.sortInfo.field === "supplierInvoiceNumber" &&
                    props.sortInfo.order,
                ellipsis: true,
                render: (value: string) => {
                    return <p className="Invoices__cellText">{value}</p>
                },
                ...getColumnSearchProps(
                    "supplierInvoiceNumber",
                    "по номеру ТТН",
                    props.confirmSearch
                ),
                filterIcon: (filtered: boolean) => (
                    <SearchOutlined
                        className={
                            props.textSearchFilter &&
                            props.textSearchFilter.supplierInvoiceNumber
                                ? "search-outlined"
                                : undefined
                        }
                        rev={undefined}
                    />
                ),
            },
            {
                title: <p className="Invoices__headerTitle">Организация</p>,
                dataIndex: "firm",
                align: "left",
                className: "min-width",
                sorter: true,
                sortOrder:
                    props.sortInfo &&
                    props.sortInfo.field === "firm" &&
                    props.sortInfo.order,
                filters: filterList(props.invoicesFilters?.firms),
                filteredValue:
                    props.filteredValue && props.filteredValue["firm"],
                filterSearch: (input: any, record: any) =>
                    filterSearch(input, record),
                ellipsis: true,
                render: (value: string) => {
                    return <p className="Invoices__cellText">{value}</p>
                },
            },
            {
                title: <p className="Invoices__headerTitle">Город</p>,
                dataIndex: "city",
                align: "left",
                className: "min-width",
                sorter: true,
                sortOrder:
                    props.sortInfo &&
                    props.sortInfo.field === "city" &&
                    props.sortInfo.order,
                filters: filterList(props.invoicesFilters?.cities),
                filteredValue: props.filteredValue && props.filteredValue.city,
                filterSearch: (input: any, record: any) =>
                    filterSearch(input, record),
                ellipsis: true,
                render: (value: string) => {
                    return <p className="Invoices__cellText">{value}</p>
                },
            },
            {
                title: <p className="Invoices__headerTitle">Формат</p>,
                dataIndex: "storeFormat",
                align: "left",
                className: "min-width",
                sorter: true,
                sortOrder:
                    props.sortInfo &&
                    props.sortInfo.field === "storeFormat" &&
                    props.sortInfo.order,
                filters: filterList(props.invoicesFilters?.storeFormats),
                filteredValue:
                    props.filteredValue && props.filteredValue["storeFormat"],
                filterSearch: (input: any, record: any) =>
                    filterSearch(input, record),
                ellipsis: true,
                render: (value: string) => {
                    return <p className="Invoices__cellText">{value}</p>
                },
            },
            {
                title: <p className="Invoices__headerTitle">Магазин</p>,
                dataIndex: "store",
                align: "left",
                className: "min-width",
                sorter: true,
                sortOrder:
                    props.sortInfo &&
                    props.sortInfo.field === "store" &&
                    props.sortInfo.order,
                filters: filterList(props.invoicesFilters?.stores),
                filteredValue:
                    props.filteredValue && props.filteredValue["store"],
                filterSearch: (input: any, record: any) =>
                    filterSearch(input, record),
                ellipsis: true,
                render: (value: string) => {
                    return <p className="Invoices__cellText">{value}</p>
                },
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
            //   filters: filterList(props.invoicesFilters?.storages),
            //   filteredValue: props.filteredValue && props.filteredValue["storage"],
            //   filterSearch: (input: any, record: any) => filterSearch(input, record),
            //   ellipsis: true,
            // },
            {
                title: <p className="Invoices__headerTitle">Сумма</p>,
                dataIndex: "sum",
                align: "left",
                className: "min-width",
                ellipsis: true,
                render: (value: number) => {
                    return <p className="Invoices__cellText">{value}</p>
                },
                ...getColumnSearchProps(
                    "sum",
                    "по сумме",
                    props.confirmSearch,
                    "number"
                ),
            },
            {
                title: <p className="Invoices__headerTitle">Сумма НДС</p>,
                dataIndex: "vatAmount",
                align: "left",
                className: "min-width",
                ellipsis: true,
                render: (value: number) => {
                    return <p className="Invoices__cellText">{value}</p>
                },
            },
            {
                title: <p className="Invoices__headerTitle">Сумма ТТН</p>,
                dataIndex: "supplierInvoiceSum",
                align: "left",
                className: "min-width",

                ...getColumnSearchProps(
                    "supplierInvoiceSum",
                    "по сумме ТТН",
                    props.confirmSearch,
                    "number"
                ),
                render: (
                    supplierInvoiceSum: number,
                    record: IInvoicesResponse
                ) => {
                    let key = "sum_ttn_" + record.id
                    let color =
                        supplierInvoiceSum && supplierInvoiceSum !== record.sum
                            ? "error"
                            : "default"
                    return (
                        <Tag color={color} key={key} className="Invoices__tag">
                            <p className="Invoices__cellText">
                                {supplierInvoiceSum}
                            </p>
                        </Tag>
                    )
                },
                ellipsis: true,
            },
            {
                title: <p className="Invoices__headerTitle">НДС ТТН</p>,
                dataIndex: "supplierInvoiceVatAmount",
                align: "right",
                className: "min-width",
                render: (
                    supplierInvoiceVatAmount: number,
                    record: IInvoicesResponse
                ) => {
                    let key = "ndc_ttn_" + record.id
                    let color =
                        supplierInvoiceVatAmount &&
                        supplierInvoiceVatAmount !== record.vatAmount
                            ? "error"
                            : "default"
                    return (
                        <Tag color={color} key={key} className="Invoices__tag">
                            <p className="Invoices__cellText">
                                {supplierInvoiceVatAmount}
                            </p>
                        </Tag>
                    )
                },
                ellipsis: true,
            },
            {
                title: (
                    <p className="Invoices__headerTitle">Категория ошибки</p>
                ),
                dataIndex: "errors",
                align: "left",
                className: "min-width",
                filters: filterList(props.invoicesFilters?.errors),
                filteredValue:
                    props.filteredValue && props.filteredValue["errors"],
                filterSearch: (input: any, record: any) =>
                    filterSearch(input, record),
                ellipsis: true,
                render: (value: string) => {
                    return <p className="Invoices__cellText">{value}</p>
                },
            },
            {
                title: <p className="Invoices__headerTitle">Статус</p>,
                dataIndex: "status",
                align: "left",
                className: "min-width",
                sorter: true,
                sortOrder:
                    props.sortInfo &&
                    props.sortInfo.field === "status" &&
                    props.sortInfo.order,
                filters: filterList(props.invoicesFilters?.statuses),
                filteredValue:
                    props.filteredValue && props.filteredValue["status"],
                filterSearch: (input: any, record: any) =>
                    filterSearch(input, record),
                ellipsis: true,
                render: (value: string) => {
                    return <p className="Invoices__cellText">{value}</p>
                },
            },
            {
                title: <p className="Invoices__headerTitle">Номера ПП</p>,
                dataIndex: "paymentOrders",
                align: "left",
                className: "min-width",
                ellipsis: {
                    showTitle: true,
                },
                render: (paymentOrders: string, record: IInvoicesResponse) => {
                    return (
                        <Tooltip
                            placement="topLeft"
                            title={
                                <Space direction="vertical" size={1}>
                                    {paymentOrders.split(";")}
                                </Space>
                            }
                        >
                            <p className="Invoices__cellText">
                                {paymentOrders}
                            </p>
                        </Tooltip>
                    )
                },
            },
            {
                title: <p className="Invoices__headerTitle">Плательщик</p>,
                dataIndex: "payer",
                align: "left",
                className: "min-width",
                ellipsis: true,
                render: (value: string) => {
                    return <p className="Invoices__cellText">{value}</p>
                },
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
                                        verticalAlign: "inherit",
                                        fill: "white",
                                    }}
                                />
                            }
                            onClick={props.checkAllRow}
                        />
                    ) : (
                        ""
                    ),
                dataIndex: "key",
                align: "left",
                fixed:
                    props.createRegister || props.editRegister
                        ? "right"
                        : false,
                render: (key: number, record: IInvoicesResponse) => {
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
                                        color: "var(--COLOR_PRIMARY_BUTTON)",
                                        height: "12px",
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
            className="Invoices"
            loading={props.loading}
            // @ts-ignore
            columns={columns}
            dataSource={props.invoices}
            bordered
            size="small"
            onChange={props.handleChange}
            pagination={{
                current: props.currentPage,
                position: ["bottomLeft"],
                showSizeChanger: true,
                hideOnSinglePage: false,
                size: "small",
                total: props.totalPages,
                pageSize: props.pageSize,
                pageSizeOptions: arrPageSize(),
                // pageSizeOptions: [props.pageSize, "Все"],
                onShowSizeChange: (current, size) => {
                    props.setPageSize(size)
                },
            }}
            scroll={{ x: "max-content", y: props.scroll }}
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
                        ? "Invoices__ant-table-row-selected Invoices__ant-table-row"
                        : "Invoices__ant-table-row"
                    : props.selectedRowKey === record.key
                      ? "Invoices__ant-table-row-selected Invoices__ant-table-row"
                      : "Invoices__ant-table-row"
            }
        />
    )
}
