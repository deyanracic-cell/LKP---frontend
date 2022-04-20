import { useState, useEffect, Fragment, useCallback } from 'react'
import 'antd/dist/antd.css'
import {
    IUndersupplyTableItem,
    IValue,
    BatchParametersApiType,
    IUndersupplyTableFilters,
    IUndersupplyTableQueryApi,
} from 'types'
import { TableSupplierForm } from 'components/services/undersupply/tableSupplier'
import { UserActionContainer } from '../userAction'
import { Spin } from 'antd'
import {
    UNDERSUPPLY_BATCH_PARAMETERS,
    UNDERSUPPLY_CHANGE_ORDER_STATUS,
    UNDERSUPPLY_TABLE_CONTENT,
} from 'modules/endpoints'
import { commonActions, undersupplyActions } from 'redux/actions'
import { IRootState } from 'redux/reducers/state'
import './styles.css'
import { useDispatch, useSelector } from 'react-redux'
import { useFetch } from 'hooks'
import {
    checkFetchResponse,
    objToQueryString,
    openNotification,
} from 'modules/common'
import { PageHeaderTableSupplierContainer } from '../pageHeaderTableSupplier'
import { ParametersTableSupplierContainer } from '../parametersTableSupplier'
import { getScrollPaginationTable } from 'modules/utils'
import { off } from 'process'

export const TableSupplierContainer: React.FC = () => {
    const dispatch = useDispatch()
    const currentSupplier = useSelector(
        (state: IRootState) => state.user.currentSupplier
    )
    const stateUndersupply = useSelector(
        (state: IRootState) => state.undersupply
    )
    const user = useSelector((state: IRootState) => state.user)
    const shops = useSelector((state: IRootState) => state.common.shops)
    const tableContent = useSelector(
        (state: IRootState) => state.undersupply.tableContent
    )
    const status = useSelector((state: IRootState) => state.undersupply.status)
    const period = useSelector((state: IRootState) => state.undersupply.period)
    const loading = useSelector(
        (state: IRootState) => state.undersupply.loading
    )

    const [actionVisible, setActionVisible] = useState(false)
    const [parametersVisible, setParametersVisible] = useState(false)
    const [actionType, setActionType] = useState('')
    const [batchParameters, setActionBatchParameters] = useState(
        defaultBatchParameters()
    )
    const [batchParameter, setBatchParameter] = useState('')
    const [rowProps, setRowProps] = useState({} as IUndersupplyTableItem)

    const [actionComposition, setActionComposition] = useState([] as string[])
    const [searchText, setSearchText] = useState('')
    const [searchedColumn, setSearchedColumn] = useState('')
    const [totalPages, setTotalPages] = useState(1)
    const [pageSize, setPageSize] = useState(10)
    const [filteredValue, setFilteredValue] = useState(
        null as null | IUndersupplyTableFilters
    )
    const [sortInfo, setSortInfo] = useState(null as null | any)

    const {
        response: batchParametersResponse,
        performFetch: batchParametersPerformFetch,
    } = useFetch(UNDERSUPPLY_BATCH_PARAMETERS)
    const {
        response: changeOrderStatusResponse,
        performFetch: changeOrderStatusPerformFetch,
    } = useFetch(UNDERSUPPLY_CHANGE_ORDER_STATUS)

    // const {
    //     response: undersupplyResponse,
    //     performFetch: undersupplyPerformFetch,
    // } = useFetch(UNDERSUPPLY_TABLE_CONTENT)

    // const refreshTablePageUndersupply = useCallback(
    //     (
    //         offset: any,
    //         limit: any,
    //         params:
    //             | {
    //                   filters: IUndersupplyTableFilters
    //                   order: { field: string; dir: string } | null
    //               }
    //             | false
    //     ) => {
    //         if (currentSupplier.id !== '') {
    //             setLoading(true)
    //             const query: IUndersupplyTableQueryApi = {
    //                 supplierId: currentSupplier.id,
    //                 dateFrom:
    //                     stateUndersupply.period.startDate.moment.format(
    //                         'YYYY-MM-DD'
    //                     ),
    //                 dateTo: stateUndersupply.period.endDate.moment.format(
    //                     'YYYY-MM-DD'
    //                 ),
    //                 offset: offset,
    //                 limit: limit,
    //                 sort:
    //                     params && params.order
    //                         ? params.order.field + '+' + params.order.dir
    //                         : '',
    //                 stores:
    //                     params && params.filters && params.filters.store
    //                         ? params.filters.store.join(',')
    //                         : '',
    //                 status:
    //                     params && params.filters && params.filters.status
    //                         ? params.filters.status.join(',')
    //                         : '',
    //             }
    //             const queryString = objToQueryString(query)
    //             undersupplyPerformFetch({
    //                 parameters: ['/?' + queryString],
    //             })
    //         }
    //     },
    //     [
    //         currentSupplier.id,
    //         undersupplyPerformFetch,
    //         stateUndersupply.period.endDate.moment,
    //         stateUndersupply.period.startDate.moment,
    //     ]
    // )

    const handleChange = (
        pagination: any,
        filters: IUndersupplyTableFilters,
        sorter: any
    ) => {
        const offset =
            pagination.current * pagination.pageSize - pagination.pageSize
        const limit = pagination.pageSize as number
        setFilteredValue(filters)
        setSortInfo(sorter)
        const params = {
            filters: filters,
            order: null as { field: string; dir: string } | null,
        }

        if (sorter.hasOwnProperty('column')) {
            params.order = {
                field: sorter.field,
                dir: sorter.order === 'ascend' ? 'asc' : 'desc',
            }
        }
        setPageSize(limit)
        dispatch(
            undersupplyActions.getTableContent({
                supplierCode: currentSupplier.id,
                orderStatus: status.id,
                startDate: period.startDate.dateString,
                endDate: period.endDate.dateString,
                limit: limit.toString(),
                offset: offset.toString(),
                sort: '',
                stores: '',
                status: '',
            })
        )
        // refreshTableContent(offset, limit, params)
        //refreshTablePageUndersupply(offset, limit, params)
    }

    useEffect(() => {
        // let pagePagination = getScrollPaginationTable(
        //     'a-content',
        //     'undersupply-table'
        // ).pagination
        // if (pagePagination) {
        //     setPageSize(pagePagination)
        // }
        setTotalPages(tableContent.totalCount)
    }, [tableContent])

    useEffect(() => {
        // TODO: перенести получение (помещение в редакс) магазинов во что-нибудь "общее"
        dispatch(commonActions.getShops())
        dispatch(undersupplyActions.getReasons())
        dispatch(
            undersupplyActions.changeStatus({
                id: 'undersupply',
                value: 'Недопоставка',
            })
        )
    }, [])

    const refreshPageSizeScroll = useCallback(() => {
        const divCom = document.getElementsByClassName('col-invoices')[0]

        const divTbl = document.getElementById('invoice-table')

        let yDivComm = 0

        let tHeaderBottom = 0

        let yDivPag = 0

        let divPag

        if (divCom) {
            if (divTbl) {
                const tHeader =
                    divTbl.getElementsByClassName('ant-table-thead')[0]

                if (tHeader) {
                    tHeaderBottom = tHeader.getBoundingClientRect().height
                }

                divPag = divCom.getElementsByClassName(
                    'ant-table-pagination'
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

        return { pageSize: page, scroll: heightScroll }
    }, [])

    useEffect(() => {
        const pageSizeScroll = refreshPageSizeScroll()

        dispatch(
            undersupplyActions.getTableContent({
                supplierCode: currentSupplier.id,
                orderStatus: status.id,
                startDate: period.startDate.dateString,
                endDate: period.endDate.dateString,
                limit: pageSizeScroll.pageSize.toString(),
            })
        )
        // setPageSize(pageSizeScroll.pageSize)
        // setScroll(pageSizeScroll.scroll)
        // refreshTableContent()
    }, [currentSupplier.id, status.id, period])

    // const refreshTableContent = () => {
    //     if (currentSupplier.id !== '' && status.id !== '') {
    //         dispatch(
    //             undersupplyActions.getTableContent({
    //                 supplierCode: currentSupplier.id,
    //                 orderStatus: status.id,
    //                 startDate: period.startDate.dateString,
    //                 endDate: period.endDate.dateString,
    //             })
    //         )
    //     }
    // }

    const refreshTableContent_temp = () => {}

    // const refreshTableContent = useCallback(
    //     (
    //         offset: any,
    //         limit: any,
    //         params:
    //             | {
    //                   filters: IUndersupplyTableFilters
    //                   order: { field: string; dir: string } | null
    //               }
    //             | false
    //     ) => {
    //         if (currentSupplier.id !== '') {
    //             const query: IUndersupplyTableQueryApi = {
    //                 supplierId: currentSupplier.id,
    //                 dateFrom:
    //                     stateUndersupply.period.startDate.moment.format(
    //                         'YYYY-MM-DD'
    //                     ),
    //                 dateTo: stateUndersupply.period.endDate.moment.format(
    //                     'YYYY-MM-DD'
    //                 ),
    //                 offset: offset,
    //                 limit: limit,
    //                 sort:
    //                     params && params.order
    //                         ? params.order.field + '+' + params.order.dir
    //                         : '',
    //                 stores:
    //                     params && params.filters && params.filters.store
    //                         ? params.filters.store.join(',')
    //                         : '',
    //                 status:
    //                     params && params.filters && params.filters.status
    //                         ? params.filters.status.join(',')
    //                         : '',
    //             }
    //             const queryString = objToQueryString(query)
    //             undersupplyPerformFetch({
    //                 parameters: ['/?' + queryString],
    //             })
    //         }
    //     },
    //     [
    //         currentSupplier.id,
    //         undersupplyPerformFetch,
    //         stateUndersupply.period.endDate.moment,
    //         stateUndersupply.period.startDate.moment,
    //     ]
    // )

    useEffect(() => {
        if (status.id === 'arrivalExpected') {
            setActionComposition([])
        } else if (status.id === 'investigation') {
            setActionComposition(['accept', 'reject'])
        } else {
            setActionComposition(['accept', 'reject', 'investigation'])
        }
    }, [status.id, tableContent]) // status.id

    useEffect(() => {
        const checkResult = checkFetchResponse(batchParametersResponse)
        if (checkResult.loading) return
        if (checkResult.error) {
            openNotification('error', 'Ошибка', checkResult.message)
            return
        }
        if (checkResult.data === undefined) return
        getBatchParameters(checkResult.data)
    }, [batchParametersResponse])

    useEffect(() => {
        const checkResult = checkFetchResponse(changeOrderStatusResponse)
        if (checkResult.loading) return
        if (checkResult.error) {
            dispatch(undersupplyActions.loading(false))
            openNotification('error', 'Ошибка', checkResult.message)
            return
        }
        if (checkResult.data === undefined) return
        changeOrderStatus()
        dispatch(undersupplyActions.loading(false))
    }, [changeOrderStatusResponse])

    function defaultBatchParameters() {
        return [
            {
                id: 'default',
                value: 'текущей строки',
            },
        ]
    }

    const changeOrderStatus = () => {
        if (batchParameter === 'default') {
            const newTableContent = tableContent.orders.filter(
                (el: IUndersupplyTableItem) => el.key !== rowProps.key
            )
            dispatch(
                undersupplyActions.loadTableContent({
                    orders: newTableContent,
                    totalCount: tableContent.totalCount,
                })
            )
        } else if (batchParameter === 'document') {
            const newTableContent = tableContent.orders.filter(
                (el: IUndersupplyTableItem) =>
                    !(
                        el.orderNumber === rowProps.orderNumber &&
                        el.orderDate === rowProps.orderDate
                    )
            )
            dispatch(
                undersupplyActions.loadTableContent({
                    orders: newTableContent,
                    totalCount: tableContent.totalCount,
                })
            )
        } else if (
            batchParameter === 'shops' ||
            batchParameter === 'allDocuments'
        ) {
            const newTableContent = tableContent.orders.filter(
                (el: IUndersupplyTableItem) =>
                    !(
                        el.code === rowProps.code &&
                        el.receiptDatePlan === rowProps.receiptDatePlan
                    )
            )
            dispatch(
                undersupplyActions.loadTableContent({
                    orders: newTableContent,
                    totalCount: tableContent.totalCount,
                })
            )
        }
    }

    const getBatchParameters = (data: BatchParametersApiType | undefined) => {
        let batchParameters = defaultBatchParameters()
        if (data === undefined) return
        if (data.quantityOfGoods > 1) {
            batchParameters.push({
                id: 'document',
                value: 'всех товаров текущего заказа',
            })
        }
        if (data.quantityOfShops > 1) {
            batchParameters.push({
                id: 'shops',
                value: 'всех магазинов на дату заказа',
            })
        }
        if (data.quantityOfDocuments > 1) {
            batchParameters.push({
                id: 'allDocuments',
                value: 'текущего товара во всех заказах',
            })
        }
        setActionBatchParameters(batchParameters)
    }

    const getOrderStatus = () => {
        switch (actionType) {
            case 'accept':
                return 'confirmedBySupplier'
            case 'reject':
                return 'notConfirmed'
            case 'investigation':
                return 'investigation'
            default:
                return ''
        }
    }

    const handleUserAction = (
        bParameter: string,
        reason: string,
        comment: string
    ) => {
        setBatchParameter(bParameter)
        const orderStatus = getOrderStatus()
        switch (bParameter) {
            case 'default':
                changeOrderStatusDefault(reason, comment, orderStatus)
                break
            case 'shops':
                changeOrderStatusShops(reason, comment, orderStatus)
                break
            case 'document':
                changeOrderStatusDocument(reason, comment, orderStatus)
                break
            case 'allDocuments':
                changeOrderStatusAllDocuments(reason, comment, orderStatus)
                break
        }
    }

    const orderStatusRequestStructure = () => {
        return {
            feature: '',
            supplierCode: currentSupplier.id,
            orderNumber: '',
            orderDate: '',
            shopCode: '',
            productCode: '',
            receiptDate: '',
            currentOrderStatus: status.id,
            periodStart: '01.01.0001',
            periodEnd: '01.01.0001',
            orderStatus: '',
            reasonCode: '',
            comment: '',
        }
    }

    const changeOrderStatusDefault = (
        reasonId: string,
        comment: string,
        orderStatus: string
    ) => {
        const shop: IValue | undefined = shops.find(
            (el: IValue) => el.value === rowProps.shop
        )
        if (shop === undefined) return

        const requestData = orderStatusRequestStructure()
        requestData.orderNumber = rowProps.orderNumber
        requestData.orderDate = rowProps.orderDate
        requestData.shopCode = shop.id
        requestData.productCode = rowProps.code
        requestData.orderStatus = orderStatus
        requestData.reasonCode = reasonId
        requestData.comment = comment

        dispatch(undersupplyActions.loading(true))
        changeOrderStatusPerformFetch({
            data: requestData,
        })
    }

    const changeOrderStatusShops = (
        reasonId: string,
        comment: string,
        orderStatus: string
    ) => {
        const requestData = orderStatusRequestStructure()
        requestData.feature = 'shops'
        requestData.productCode = rowProps.code
        requestData.receiptDate = rowProps.receiptDatePlan
        requestData.orderStatus = orderStatus
        requestData.reasonCode = reasonId
        requestData.comment = comment

        dispatch(undersupplyActions.loading(true))
        changeOrderStatusPerformFetch({
            data: requestData,
        })
    }

    const changeOrderStatusDocument = (
        reasonId: string,
        comment: string,
        orderStatus: string
    ) => {
        const shop: IValue | undefined = shops.find(
            (el: IValue) => el.value === rowProps.shop
        )
        if (shop === undefined) return

        const requestData = orderStatusRequestStructure()
        requestData.feature = 'document'
        requestData.orderNumber = rowProps.orderNumber
        requestData.orderDate = rowProps.orderDate
        requestData.receiptDate = rowProps.receiptDatePlan
        requestData.orderStatus = orderStatus
        requestData.reasonCode = reasonId
        requestData.comment = comment

        dispatch(undersupplyActions.loading(true))
        changeOrderStatusPerformFetch({
            data: requestData,
        })
    }

    const changeOrderStatusAllDocuments = (
        reasonId: string,
        comment: string,
        orderStatus: string
    ) => {
        const requestData = orderStatusRequestStructure()
        requestData.feature = 'allDocuments'
        requestData.productCode = rowProps.code
        requestData.receiptDate = rowProps.receiptDatePlan
        requestData.periodStart = period.startDate.dateString
        requestData.periodEnd = period.endDate.dateString
        requestData.orderStatus = orderStatus
        requestData.reasonCode = reasonId
        requestData.comment = comment

        dispatch(undersupplyActions.loading(true))
        changeOrderStatusPerformFetch({
            data: requestData,
        })
    }

    const handleSearch = (
        selectedKeys: string[],
        confirm: () => void,
        dataIndex: string
    ) => {
        confirm()
        setSearchText(selectedKeys[0])
        setSearchedColumn(dataIndex)
    }

    const handleReset = (clearFilters: () => void) => {
        clearFilters()
        setSearchText('')
    }

    const handleActionOnClick = (row: IUndersupplyTableItem, type: string) => {
        batchParametersPerformFetch({
            parameters: {
                orderNumber: row.orderNumber,
                orderDate: row.orderDate,
                productCode: row.code,
                orderStatus: status.id,
                receiptDate: row.receiptDatePlan,
                periodStart: period.startDate.dateString,
                periodEnd: period.endDate.dateString,
            },
        })
        setActionType(type)
        setActionVisible(true)
        setRowProps(row)
    }

    return (
        <Fragment>
            <Spin size="large" spinning={loading} delay={300}>
                <div
                    className="div-table"
                    style={{ height: 'var(--LAYOUT_HEIGHT)' }}
                >
                    <PageHeaderTableSupplierContainer
                        setParametersVisible={setParametersVisible}
                        refreshTableContent={refreshTableContent_temp}
                        currentSupplier={currentSupplier}
                        status={status}
                        period={period}
                        user={user}
                    />
                    <ParametersTableSupplierContainer
                        parametersVisible={parametersVisible}
                        setParametersVisible={setParametersVisible}
                        status={status}
                        period={period}
                    />
                    <TableSupplierForm
                        tableContent={tableContent}
                        actionComposition={actionComposition}
                        handleSearch={handleSearch}
                        handleReset={handleReset}
                        handleActionOnClick={handleActionOnClick}
                        totalPages={totalPages}
                        handleChange={handleChange}
                        pageSize={pageSize}
                        setPageSize={setPageSize}
                        sortInfo={sortInfo}
                    />
                </div>
                <UserActionContainer
                    actionVisible={actionVisible}
                    batchParameters={batchParameters}
                    setActionVisible={setActionVisible}
                    rowProps={rowProps}
                    handleUserAction={handleUserAction}
                    actionType={actionType}
                />
            </Spin>
        </Fragment>
    )
}
