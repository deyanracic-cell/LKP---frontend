/* eslint-disable */

import { Invoices } from "components/services/invoice/invoices"
import {
    IInvoicesTableFilters,
    IInvoicesTableTextSearchFilters,
} from "types/invoice"
import React, { useState, useEffect, useCallback } from "react"
import { useSelector } from "react-redux"
import { IRootState } from "redux/reducers/state"
import { openNotification } from "modules/common"
import { invoicesActions } from "redux/actions/invoices"
import { emptyDate } from "modules/undersupply"
import { IInvoicesResponse, IRegisterItemsData } from "api/invoice/types"
import { invoiceApi } from "api/invoice/api"
import { Col } from "antd"
// import { TransferContainer } from "../transfer"
import { useAppDispatch } from "redux/store"
import dayjs from "dayjs"
import { DateFormat } from "types"
import { TransferContainer } from "../transfer"

export const InvoicesContainer: React.FC = () => {
    const dispatch = useAppDispatch()
    const currentSupplier = useSelector(
        (state: IRootState) => state.user.currentSupplier
    )
    const stateInvoices = useSelector((state: IRootState) => state.invoices)
    const stateCollapseRegister = useSelector(
        (state: IRootState) => state.invoices.collapseRegisters
    )

    const [paramsPagination, setParamsPagination] = useState({
        offset: 0,
        limit: 1,
        params: false as
            | {
                  filters: IInvoicesTableFilters | null
                  order: { field: string; dir: string } | null
              }
            | false,
        textSearchFilter: false as IInvoicesTableTextSearchFilters | false,
    })
    const [textSearchFilter, setTextSearchFilter] = useState(
        false as IInvoicesTableTextSearchFilters | false
    )

    const [scroll, setScroll] = useState(10)
    const [currentPage, setCurrentPage] = useState(1)
    const [sortInfo, setSortInfo] = useState(null as null | any)
    const [limit, setLimit] = useState(1)
    const [offset, setOffset] = useState(1)
    const [params, setParams] = useState(
        false as
            | {
                  filters: IInvoicesTableFilters | null
                  order: { field: string; dir: string } | null
              }
            | false
    )

    const [defaultPageSize, setDefaultPageSize] = useState(1)

    const { data: invoicesFilters, isFetching: loadingInvoicesFilters } =
        invoiceApi.endpoints.getInvoicesFilters.useQuery({
            supplierId: currentSupplier.id,
            dateFrom: dayjs(
                stateInvoices.period.startDate,
                DateFormat.toStringDD
            ).format(DateFormat.toStringYYY),
            dateTo: dayjs(
                stateInvoices.period.endDate,
                DateFormat.toStringDD
            ).format(DateFormat.toStringYYY),
            error: stateInvoices.errorsChk,
            paymentDateFrom: stateInvoices.paymentPeriod.startDate.dayjs
                ? stateInvoices.paymentPeriod.startDate.dayjs.format(
                      DateFormat.toStringYYY
                  )
                : emptyDate.dateString2,
            paymentDateTo: stateInvoices.paymentPeriod.endDate.dayjs
                ? stateInvoices.paymentPeriod.endDate.dayjs.format(
                      DateFormat.toStringYYY
                  )
                : emptyDate.dateString2,
        })

    const { data: invoices, isFetching: loadingInvoices } =
        invoiceApi.endpoints.getInvoices.useQuery({
            supplierId: currentSupplier.id,
            dateFrom: dayjs(
                stateInvoices.period.startDate,
                DateFormat.toStringDD
            ).format(DateFormat.toStringYYY),
            dateTo: dayjs(
                stateInvoices.period.endDate,
                DateFormat.toStringDD
            ).format(DateFormat.toStringYYY),
            paymentDateFrom: stateInvoices.paymentPeriod.startDate.dayjs
                ? stateInvoices.paymentPeriod.startDate.dayjs.format(
                      DateFormat.toStringYYY
                  )
                : emptyDate.dateString2,
            paymentDateTo: stateInvoices.paymentPeriod.endDate.dayjs
                ? stateInvoices.paymentPeriod.endDate.dayjs.format(
                      DateFormat.toStringYYY
                  )
                : emptyDate.dateString2,
            error: stateInvoices.errorsChk,
            offset: paramsPagination.offset,
            limit: paramsPagination.limit,
            sort:
                paramsPagination.params && paramsPagination.params.order
                    ? paramsPagination.params.order.field +
                      "+" +
                      paramsPagination.params.order.dir
                    : "",
            firms:
                paramsPagination.params &&
                paramsPagination.params.filters &&
                paramsPagination.params.filters.firm
                    ? paramsPagination.params.filters.firm.join(",")
                    : "",
            cities:
                paramsPagination.params &&
                paramsPagination.params.filters &&
                paramsPagination.params.filters.city
                    ? paramsPagination.params.filters.city.join(",")
                    : "",
            stores:
                paramsPagination.params &&
                paramsPagination.params.filters &&
                paramsPagination.params.filters.store
                    ? paramsPagination.params.filters.store.join(",")
                    : "",
            storeFormats:
                paramsPagination.params &&
                paramsPagination.params.filters &&
                paramsPagination.params.filters.storeFormat
                    ? paramsPagination.params.filters.storeFormat.join(",")
                    : "",
            storages:
                paramsPagination.params &&
                paramsPagination.params.filters &&
                paramsPagination.params.filters.storage
                    ? paramsPagination.params.filters.storage.join(",")
                    : "",
            errors:
                paramsPagination.params &&
                paramsPagination.params.filters &&
                paramsPagination.params.filters.errors
                    ? paramsPagination.params.filters.errors.join(",")
                    : "",
            statuses:
                paramsPagination.params &&
                paramsPagination.params.filters &&
                paramsPagination.params.filters.status
                    ? paramsPagination.params.filters.status.join(",")
                    : "",
            orderNumber:
                paramsPagination.textSearchFilter &&
                paramsPagination.textSearchFilter.orderNumber
                    ? paramsPagination.textSearchFilter.orderNumber
                    : "",
            supplierInvoiceNumber:
                paramsPagination.textSearchFilter &&
                paramsPagination.textSearchFilter.supplierInvoiceNumber
                    ? paramsPagination.textSearchFilter.supplierInvoiceNumber
                    : "",
            number:
                paramsPagination.textSearchFilter &&
                paramsPagination.textSearchFilter.number
                    ? paramsPagination.textSearchFilter.number
                    : "",
            sum:
                paramsPagination.textSearchFilter &&
                paramsPagination.textSearchFilter.sum
                    ? paramsPagination.textSearchFilter.sum
                    : "",
            supplierInvoiceSum:
                paramsPagination.textSearchFilter &&
                paramsPagination.textSearchFilter.supplierInvoiceSum
                    ? paramsPagination.textSearchFilter.supplierInvoiceSum
                    : "",
        })

    const [addNewRegisterData] =
        invoiceApi.endpoints.addNewRegisterData.useMutation()

    useEffect(() => {
        if (stateInvoices.reLoadInvoices) {
            refreshTableInvoices()
            dispatch(invoicesActions.reLoadInvoices(false))
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [stateInvoices.reLoadInvoices])

    const refreshPageSizeScroll = useCallback(() => {
        const divCom = document.getElementsByClassName("col-invoices")[0]
        const divTbl = document.getElementById("invoice-table")
        let yDivComm = 0
        let tHeaderBottom = 0
        let yDivPag = 0
        let divPag
        if (divCom) {
            if (divTbl) {
                const tHeader =
                    divTbl.getElementsByClassName("ant-table-thead")[0]
                if (tHeader) {
                    tHeaderBottom = tHeader.getBoundingClientRect().height
                }
                divPag = divCom.getElementsByClassName(
                    "ant-table-pagination"
                )[0]
                if (divPag) {
                    yDivPag = divPag.getBoundingClientRect().height
                } else {
                    yDivPag = 56
                }
            }
            yDivComm = divCom.getBoundingClientRect().height
        }
        const heightScroll = yDivComm - tHeaderBottom - yDivPag - 5
        const page = Math.floor(heightScroll / 39)
        setScroll(heightScroll)
        return { pageSize: page, scroll: heightScroll }
    }, [])

    useEffect(() => {
        if (!stateInvoices.reLoadInvoices) {
            const page = refreshPageSizeScroll().pageSize

            const params = {
                filters: stateInvoices.invoicesFiltersValue,
                order: null as { field: string; dir: string } | null,
            }

            if (sortInfo) {
                params.order = {
                    field: sortInfo.field,
                    dir: sortInfo.order === "ascend" ? "asc" : "desc",
                }
            }
            let indexTr = 0
            if (stateInvoices.selectedRowInvoicesKey) {
                const trs = document
                    .getElementById("invoice-table")
                    ?.querySelectorAll("tbody tr[data-row-key]")
                trs?.forEach((tr: any, index: number) => {
                    if (
                        tr.dataset.rowKey ===
                        stateInvoices.selectedRowInvoicesKey
                    ) {
                        indexTr = index
                    }
                })
            }
            const indexElement =
                currentPage * paramsPagination.limit -
                paramsPagination.limit +
                indexTr
            const offset = Math.floor(indexElement / page) * page
            setCurrentPage(indexElement ? Math.ceil(indexElement / page) : 1)

            setParamsPagination({
                offset: offset,
                limit: page,
                params: params,
                textSearchFilter: textSearchFilter,
            })
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [stateInvoices.collapseRegisters])

    const refreshTableInvoices = () => {
        const page = refreshPageSizeScroll().pageSize
        dispatch(invoicesActions.setInvoicesFiltersValue(null))
        dispatch(invoicesActions.setSelectedRowInvoiceRegisterItem([]))
        dispatch(invoicesActions.setSelectedRowKeyInvoicesForRegisterData([]))
        setSortInfo(null)
        setCurrentPage(1)
        setTextSearchFilter(false)
        setDefaultPageSize(page)
        setParamsPagination({
            offset: 0,
            limit: page,
            params: false,
            textSearchFilter: false,
        })
    }

    const handleChange = (
        pagination: any,
        filters: IInvoicesTableFilters,
        sorter: any
    ) => {
        const offset =
            pagination.current * pagination.pageSize - pagination.pageSize
        const limit = pagination.pageSize
        setCurrentPage(pagination.current)
        dispatch(invoicesActions.setInvoicesFiltersValue(filters))
        setSortInfo(sorter)
        const params = {
            filters: filters,
            order: null as { field: string; dir: string } | null,
        }

        if (sorter.hasOwnProperty("column") && sorter.order) {
            params.order = {
                field: sorter.field,
                dir: sorter.order === "ascend" ? "asc" : "desc",
            }
        }

        setParamsPagination({
            offset: offset,
            limit: limit,
            params: params,
            textSearchFilter: textSearchFilter,
        })
    }

    const addRowInvoiceRegisterItem = useCallback(
        (record: IInvoicesResponse) => {
            if (!record.paymentSuspended) {
                openNotification(
                    "error",
                    "Ошибка",
                    "Пожалуйста, выберите для добавления в реестр Приходную накладную с ошибками!"
                )
                return false
            }
            const index =
                stateInvoices.selectedRowInvoicesKeyForRegisterData.indexOf(
                    record.key
                )
            const newArr = [
                ...stateInvoices.selectedRowInvoicesKeyForRegisterData,
            ]
            const newData = {
                invoiceId: record.id,
                invoiceNumber: record.number,
                invoiceDate: record.fullDate,
                supplierInvoiceNumber: record.supplierInvoiceNumber,
                errors: record.paymentSuspended,
            } as IRegisterItemsData
            if (index !== -1) {
                newArr.splice(index, 1)
                dispatch(
                    invoicesActions.delSelectedRowInvoiceRegisterItemByIndex(
                        index
                    )
                )
            } else {
                if (
                    stateInvoices.newRegisterData.some(
                        (st: IRegisterItemsData) =>
                            st.invoiceId === newData.invoiceId
                    )
                ) {
                    openNotification(
                        "info",
                        "Ошибка",
                        "Документ уже добавлен в реестр"
                    )
                    return
                }
                dispatch(
                    invoicesActions.addSelectedRowInvoiceRegisterItem(newData)
                )
                newArr.push(record.key)
            }
            dispatch(
                invoicesActions.setSelectedRowKeyInvoicesForRegisterData(newArr)
            )
        },
        [
            dispatch,
            stateInvoices.newRegisterData,
            stateInvoices.selectedRowInvoicesKeyForRegisterData,
        ]
    )
    const checkAllRow = useCallback(() => {
        const records = invoices?.tableContent
            ? [...invoices?.tableContent]
            : []

        const recordsWithoutError = records.filter(
            (record) => !record.paymentSuspended
        )
        if (recordsWithoutError.length) {
            openNotification(
                "error",
                "Ошибка",
                "Пожалуйста, выберите для добавления в реестр Приходную накладную с ошибками! Данные накладные не содержат ошибок: " +
                    recordsWithoutError.map((record) => record.number)
            )
            return false
        }
        dispatch(
            invoicesActions.setSelectedRowInvoiceRegisterItem(
                records.map(
                    (record) =>
                        ({
                            invoiceId: record.id,
                            invoiceNumber: record.number,
                            invoiceDate: record.fullDate,
                            supplierInvoiceNumber: record.supplierInvoiceNumber,
                            errors: record.paymentSuspended,
                        }) as IRegisterItemsData
                )
            )
        )
        dispatch(
            invoicesActions.setSelectedRowKeyInvoicesForRegisterData(
                records.map((record) => record.key)
            )
        )
    }, [dispatch, invoices?.tableContent])

    const rowOnClick = useCallback(
        (record: IInvoicesResponse, rowIndex: number) => {
            if (stateInvoices.createRegister || stateInvoices.editRegister) {
                addRowInvoiceRegisterItem(record)
            } else {
                //режим просмотра ТТН
                dispatch(invoicesActions.setSelectedRowKeyInvoices(record.key))
                dispatch(invoicesActions.showRegisterData(false))
                dispatch(invoicesActions.showInvoiceData(true))
            }
        },
        [
            addRowInvoiceRegisterItem,
            dispatch,
            stateInvoices.createRegister,
            stateInvoices.editRegister,
        ]
    )

    const rowOnDoubleClick = useCallback(
        async (record: IInvoicesResponse) => {
            if (stateInvoices.createRegister || stateInvoices.editRegister) {
                if (!record.paymentSuspended) {
                    openNotification(
                        "error",
                        "Ошибка",
                        "Пожалуйста, выберите для добавления в реестр Приходную накладную с ошибками!"
                    )
                    return false
                }
                const newData = {
                    invoiceId: record.id,
                    invoiceNumber: record.number,
                    invoiceDate: record.fullDate,
                    supplierInvoiceNumber: record.supplierInvoiceNumber,
                    errors: record.paymentSuspended,
                } as IRegisterItemsData
                if (
                    stateInvoices.newRegisterData.some(
                        (st: IRegisterItemsData) =>
                            st.invoiceId === newData.invoiceId
                    )
                ) {
                    openNotification(
                        "info",
                        "Ошибка",
                        "Документ уже добавлен в реестр"
                    )
                    return
                }
                dispatch(invoicesActions.loadingRegister(true))
                try {
                    await addNewRegisterData({
                        registerId: stateInvoices.selectedRowRegistersKey
                            ? stateInvoices.selectedRowRegistersKey
                            : "new",
                        body: { invoices: [record.id] },
                        // invoicesId: record.id,
                        newData: [newData],
                    }).unwrap()
                } finally {
                    dispatch(invoicesActions.loadingRegister(false))
                }
            }
        },
        [
            addNewRegisterData,
            dispatch,
            stateInvoices.createRegister,
            stateInvoices.editRegister,
            stateInvoices.newRegisterData,
            stateInvoices.selectedRowRegistersKey,
        ]
    )

    const rowInfoClick = useCallback(
        (record: IInvoicesResponse) => {
            dispatch(invoicesActions.setSelectedRowKeyInvoices(record.key))
            if (stateInvoices.createRegister || stateInvoices.editRegister) {
                dispatch(invoicesActions.showModalInvoiceData(true))
            } else {
                dispatch(invoicesActions.showRegisterData(false))
                dispatch(invoicesActions.showInvoiceData(true))
            }
        },
        [dispatch, stateInvoices.createRegister, stateInvoices.editRegister]
    )

    const setPageSize = useCallback(
        (page: number) => {
            setParamsPagination(
                Object.assign(paramsPagination, { limit: page })
            )
        },
        [paramsPagination]
    )

    const confirmSearch = useCallback(
        (value: string, field: string) => {
            let newParams = Object.assign({}, textSearchFilter)
            if (!newParams) {
                newParams = {}
            }
            newParams = Object.assign(newParams, { [field]: value })
            setTextSearchFilter(newParams)
            setParamsPagination(
                Object.assign(paramsPagination, { textSearchFilter: newParams })
            )
        },
        [paramsPagination, textSearchFilter]
    )

    return (
        <>
            <Col
                flex="1 0 60%"
                className={
                    stateCollapseRegister
                        ? "col-invoices collapse"
                        : "col-invoices"
                }
            >
                <Invoices
                    invoices={invoices ? invoices.tableContent : []}
                    invoicesFilters={invoicesFilters?.data}
                    invoicesFiltersLoading={loadingInvoicesFilters}
                    rowOnClick={rowOnClick}
                    rowOnDoubleClick={rowOnDoubleClick}
                    loading={loadingInvoices}
                    selectedRowKey={stateInvoices.selectedRowInvoicesKey}
                    selectedRowKeyForRegisterData={
                        stateInvoices.selectedRowInvoicesKeyForRegisterData
                    }
                    createRegister={stateInvoices.createRegister}
                    editRegister={stateInvoices.editRegister}
                    scroll={scroll}
                    totalPages={invoices ? invoices.totalPages : 0}
                    handleChange={handleChange}
                    pageSize={paramsPagination.limit}
                    defaultPageSize={defaultPageSize}
                    setPageSize={setPageSize}
                    filteredValue={stateInvoices.invoicesFiltersValue}
                    sortInfo={sortInfo}
                    rowInfoClick={rowInfoClick}
                    currentPage={currentPage}
                    confirmSearch={confirmSearch}
                    textSearchFilter={textSearchFilter}
                    checkAllRow={checkAllRow}
                />
            </Col>
            {/* в дизайне теперь не используется эта часть */}
            {stateInvoices.showInvoiceData || stateInvoices.showRegisterData ? (
                <Col
                    // flex="1 0 2%"
                    style={{ width: "16px" }}
                    className={
                        stateCollapseRegister
                            ? "col-transfer collapse"
                            : "col-transfer"
                    }
                >
                    <TransferContainer checkAllRow={checkAllRow} />
                </Col>
            ) : null}
        </>
    )
}
