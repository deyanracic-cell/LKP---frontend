import { useState, useEffect, useCallback } from 'react'
import { IValue, IUndersupplyTableFilters } from 'types'
import { TableSupplierForm } from 'components/services/undersupply/tableSupplier'
import { UserActionContainer } from '../userAction'
import { Spin } from 'antd'
import { commonActions, undersupplyActions } from 'redux/actions'
import { IRootState } from 'redux/reducers/state'
import './styles.css'
import { useSelector } from 'react-redux'
import { PageHeaderTableSupplierContainer } from '../pageHeaderTableSupplier'
import { ParametersTableSupplierContainer } from '../parametersTableSupplier'
import { undersupplyApi } from 'api/undersupply/api'
import {
    BatchParametersRequest,
    ChangeOrderStatusRequest,
    IUndersupplyTableItem,
} from 'api/undersupply/types'
import { useAppDispatch } from 'redux/store'

export const TableSupplierContainer: React.FC = () => {
    const dispatch = useAppDispatch()
    const instruction = useSelector(
        (state: IRootState) => state.common.instruction.undersupply
    )
    const currentSupplier = useSelector(
        (state: IRootState) => state.user.currentSupplier
    )
    const user = useSelector((state: IRootState) => state.user)
    const stores = useSelector((state: IRootState) => state.common.stores)
    const availableProducers = useSelector(
        (state: IRootState) => state.common.availableProducers
    )
    const status = useSelector((state: IRootState) => state.undersupply.status)
    const period = useSelector((state: IRootState) => state.undersupply.period)
    const loading = useSelector(
        (state: IRootState) => state.undersupply.loading
    )

    const [actionVisible, setActionVisible] = useState(false)
    const [parametersVisible, setParametersVisible] = useState(false)
    const [actionType, setActionType] = useState('')
    const [rowProps, setRowProps] = useState({} as IUndersupplyTableItem)

    const [actionComposition, setActionComposition] = useState([] as string[])
    const [scroll, setScroll] = useState(10)
    const [totalPages, setTotalPages] = useState(1)
    const [pageSize, setPageSize] = useState(10)
    const [currentPage, setCurrentPage] = useState(1)
    const [filteredValue, setFilteredValue] = useState(
        null as null | IUndersupplyTableFilters
    )
    const [sortInfo, setSortInfo] = useState(null as null | any)
    const [changeOrderStatusPerformFetch] =
        undersupplyApi.endpoints.changeOrderStatus.useMutation()

    const [batchParametersRequest, setBatchParametersRequest] = useState(
        {} as BatchParametersRequest
    )

    const [
        getUndersupplyTable,
        { data: tableContent, isFetching: tableLoading },
    ] = undersupplyApi.endpoints.getUndersupplyTable.useLazyQuery()
    const refreshPageSizeScroll = useCallback(() => {
        const divCom = document.getElementsByClassName(
            'div-table-undersupply'
        )[0]

        const divTbl = document.getElementById('undersupply-table')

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
        const page = Math.floor(heightScroll / 49)
        setPageSize(page)
        setScroll(heightScroll)
        return { pageSize: page, scroll: heightScroll }
    }, [])

    const getOrderParams = useCallback((sorter: any) => {
        let order = null
        if (sorter && sorter.hasOwnProperty('column') && sorter.order) {
            order = {
                field: sorter.field,
                dir: sorter.order === 'ascend' ? 'asc' : 'desc',
            }
        }
        return order
    }, [])
    const dispatchGetTableContent = useCallback(
        (
            limit: number,
            offset: number,
            params: {
                filters: IUndersupplyTableFilters | null
                order: { field: string; dir: string } | null
            }
        ) => {
            getUndersupplyTable({
                supplierCode: currentSupplier.id,
                orderStatus: status.id,
                dateFrom: period.startDate.dateString,
                dateTo: period.endDate.dateString,
                limit: limit.toString(),
                offset: offset.toString(),
                sort: params.order
                    ? params.order.field + '+' + params.order.dir
                    : '',
                // stores:'',
                stores:
                    params.filters && params.filters.store
                        ? params.filters.store.join(',')
                        : '',
                producers:
                    params.filters && params.filters.producer
                        ? params.filters.producer.join(',')
                        : '',
                orderNumber:
                    params.filters && params.filters.orderNumber
                        ? params.filters.orderNumber
                        : '',
                ttnNumber:
                    params.filters && params.filters.ttnNumber
                        ? params.filters.ttnNumber
                        : '',
                code:
                    params.filters && params.filters.code
                        ? params.filters.code
                        : '',
                name:
                    params.filters && params.filters.name
                        ? params.filters.name
                        : '',
                // status: '',
            })
        },
        [
            currentSupplier.id,
            getUndersupplyTable,
            period.endDate.dateString,
            period.startDate.dateString,
            status.id,
        ]
    )

    const handleChange = (
        pagination: any,
        filters: IUndersupplyTableFilters,
        sorter: any
    ) => {
        const offset =
            pagination.current * pagination.pageSize - pagination.pageSize
        const limit = pagination.pageSize as number
        setCurrentPage(pagination.current)
        setFilteredValue(filters)
        setSortInfo(sorter)
        const params = {
            filters: filters,
            order: getOrderParams(sorter) as {
                field: string
                dir: string
            } | null,
        }

        setPageSize(limit)
        dispatchGetTableContent(limit, offset, params)
    }

    useEffect(() => {
        setTotalPages(tableContent?.totalCount ? tableContent?.totalCount : 0)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [tableContent])

    useEffect(() => {
        // TODO: перенести получение (помещение в редакс) магазинов во что-нибудь "общее"
        dispatch(commonActions.getStores())
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    useEffect(() => {
        if (currentSupplier.id !== '') {
            refreshTableContent()
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [currentSupplier.id, status.id, period])

    const refreshTableContent = useCallback(() => {
        const pageSizeScroll = refreshPageSizeScroll()
        setSortInfo(null)
        setCurrentPage(1)
        getUndersupplyTable({
            supplierCode: currentSupplier.id,
            orderStatus: status.id,
            dateFrom: period.startDate.dateString,
            dateTo: period.endDate.dateString,
            limit: pageSizeScroll.pageSize.toString(),
            offset: '0',
        })
    }, [
        currentSupplier.id,
        getUndersupplyTable,
        period.endDate.dateString,
        period.startDate.dateString,
        refreshPageSizeScroll,
        status.id,
    ])

    useEffect(() => {
        if (status.id === 'arrivalExpected') {
            setActionComposition([])
        } else if (status.id === 'investigation') {
            setActionComposition(['accept', 'reject'])
        } else {
            setActionComposition(['accept', 'reject', 'investigation'])
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [status.id, tableContent]) // status.id

    const changeOrderStatus = useCallback(() => {
        const params = {
            filters: filteredValue,
            order: getOrderParams(sortInfo) as {
                field: string
                dir: string
            } | null,
        }
        dispatchGetTableContent(
            pageSize,
            currentPage * pageSize - pageSize,
            params
        )
    }, [
        currentPage,
        dispatchGetTableContent,
        filteredValue,
        getOrderParams,
        pageSize,
        sortInfo,
    ])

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
        const orderStatus = getOrderStatus()
        switch (bParameter) {
            case 'default':
                changeOrderStatusDefault(reason, comment, orderStatus)
                break
            case 'stores':
                changeOrderStatusStores(reason, comment, orderStatus)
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
            storeCode: '',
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
        const store: IValue | undefined = stores.find(
            (el: IValue) => el.value === rowProps.store
        )
        if (store === undefined) return

        dispatch(undersupplyActions.loading(true))

        const requestData: ChangeOrderStatusRequest =
            orderStatusRequestStructure()
        requestData.orderNumber = rowProps.orderNumber
        requestData.orderDate = rowProps.orderDate
        requestData.storeCode = store.id
        requestData.productCode = rowProps.code
        requestData.orderStatus = orderStatus
        requestData.reasonCode = reasonId
        requestData.comment = comment

        changeOrderStatusPerformFetchRequest(requestData)
    }

    const changeOrderStatusPerformFetchRequest = async (
        requestData: ChangeOrderStatusRequest
    ) => {
        try {
            await changeOrderStatusPerformFetch(requestData).unwrap()
            changeOrderStatus()
        } finally {
            // catch(err:any){
            //   вывод ошибки в мидлвере rtkQueryErrorLogger
            // }
            dispatch(undersupplyActions.loading(false))
        }
    }

    const changeOrderStatusStores = async (
        reasonId: string,
        comment: string,
        orderStatus: string
    ) => {
        dispatch(undersupplyActions.loading(true))
        const requestData: ChangeOrderStatusRequest =
            orderStatusRequestStructure()
        requestData.feature = 'stores'
        requestData.productCode = rowProps.code
        requestData.receiptDate = rowProps.receiptDatePlan
        requestData.orderStatus = orderStatus
        requestData.reasonCode = reasonId
        requestData.comment = comment

        changeOrderStatusPerformFetchRequest(requestData)
    }

    const changeOrderStatusDocument = async (
        reasonId: string,
        comment: string,
        orderStatus: string
    ) => {
        const store: IValue | undefined = stores.find(
            (el: IValue) => el.value === rowProps.store
        )
        if (store === undefined) return

        dispatch(undersupplyActions.loading(true))

        const requestData: ChangeOrderStatusRequest =
            orderStatusRequestStructure()
        requestData.feature = 'document'
        requestData.orderNumber = rowProps.orderNumber
        requestData.orderDate = rowProps.orderDate
        requestData.receiptDate = rowProps.receiptDatePlan
        requestData.orderStatus = orderStatus
        requestData.reasonCode = reasonId
        requestData.comment = comment

        changeOrderStatusPerformFetchRequest(requestData)
    }

    const changeOrderStatusAllDocuments = async (
        reasonId: string,
        comment: string,
        orderStatus: string
    ) => {
        dispatch(undersupplyActions.loading(true))
        const requestData: ChangeOrderStatusRequest =
            orderStatusRequestStructure()
        requestData.feature = 'allDocuments'
        requestData.productCode = rowProps.code
        requestData.receiptDate = rowProps.receiptDatePlan
        requestData.periodStart = period.startDate.dateString
        requestData.periodEnd = period.endDate.dateString
        requestData.orderStatus = orderStatus
        requestData.reasonCode = reasonId
        requestData.comment = comment

        changeOrderStatusPerformFetchRequest(requestData)
    }

    const handleActionOnClick = (row: IUndersupplyTableItem, type: string) => {
        setBatchParametersRequest({
            orderNumber: row.orderNumber,
            orderDate: row.orderDate,
            productCode: row.code,
            orderStatus: status.id,
            receiptDate: row.receiptDatePlan,
            periodStart: period.startDate.dateString,
            periodEnd: period.endDate.dateString,
        })
        setActionType(type)
        setActionVisible(true)
        setRowProps(row)
    }

    return (
        <>
            <Spin size="large" spinning={loading} delay={300}>
                <div
                    className="div-table"
                    // style={{ height: 'var(--LAYOUT_HEIGHT)' }}
                >
                    <PageHeaderTableSupplierContainer
                        setParametersVisible={setParametersVisible}
                        refreshTableContent={refreshTableContent}
                        currentSupplier={currentSupplier}
                        status={status}
                        period={period}
                        user={user}
                        instruction={instruction}
                    />
                    <ParametersTableSupplierContainer
                        parametersVisible={parametersVisible}
                        setParametersVisible={setParametersVisible}
                        status={status}
                        period={period}
                    />
                    <div
                        className="div-table-undersupply"
                        style={{
                            maxHeight: 'var(--CONTENT_WITHOUT_HEAD_HEIGHT)',
                            height: 'var(--CONTENT_WITHOUT_HEAD_HEIGHT)',
                        }}
                    >
                        <TableSupplierForm
                            loading={tableLoading}
                            tableContent={
                                tableContent ? tableContent.orders : []
                            }
                            actionComposition={actionComposition}
                            handleActionOnClick={handleActionOnClick}
                            totalPages={totalPages}
                            pageSize={pageSize}
                            currentPage={currentPage}
                            handleChange={handleChange}
                            setPageSize={setPageSize}
                            sortInfo={sortInfo}
                            scroll={scroll}
                            filteredValue={filteredValue}
                            availableProducers={availableProducers}
                            stores={stores}
                        />
                    </div>
                </div>
                <UserActionContainer
                    actionVisible={actionVisible}
                    setActionVisible={setActionVisible}
                    rowProps={rowProps}
                    handleUserAction={handleUserAction}
                    actionType={actionType}
                    batchParametersRequest={batchParametersRequest}
                />
            </Spin>
        </>
    )
}
