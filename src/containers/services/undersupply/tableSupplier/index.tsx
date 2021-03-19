import React, { useState, useEffect, Fragment } from 'react'
import 'antd/dist/antd.css'
import {
    UndersupplyTableContentType,
    ShopsType,
    OrderStatusChangeType,
} from 'types'
import TableSupplierForm from 'components/services/undersupply/tableSupplier'
import UserActionContainer from '../userAction'
import MenuTableSupplierContainer from '../menuTableSupplier'
import { notification, Spin } from 'antd'
import api from 'modules/api'
import {
    UNDERSUPPLY_BATCH_PARAMETRS,
    UNDERSUPPLY_CHANGE_ORDER_STATUS,
} from 'modules/endpoints'
import { commonActions, undersupplyActions } from 'redux/actions'
import { IRootState } from 'redux/reducers/state'
import './styles.css'
import { useDispatch, useSelector } from 'react-redux'

// @ts-ignore
// import Highlighter from 'react-highlight-words'

function TableSupplierContainer() {
    const dispatch = useDispatch()
    const userCurrentSupplier = useSelector(
        (state: IRootState) => state.user.current_supplier
    )
    const currentSupplier = useSelector(
        (state: IRootState) => state.undersupply.currentSupplier
    )
    const shops = useSelector((state: IRootState) => state.common.shops)
    const tableContent = useSelector(
        (state: IRootState) => state.undersupply.tableContent
    )
    const status = useSelector((state: IRootState) => state.undersupply.status)
    const startDate = useSelector(
        (state: IRootState) => state.undersupply.startDate
    )
    const endDate = useSelector(
        (state: IRootState) => state.undersupply.endDate
    )
    const loading = useSelector(
        (state: IRootState) => state.undersupply.loading
    )

    const [actionVisible, setActionVisible] = useState(false)
    const [actionType, setActionType] = useState('')
    const [batchParameters, setActionBatchParameters] = useState(
        defaultBatchParameters()
    )
    const [rowProps, setRowProps] = useState({} as UndersupplyTableContentType)

    const [actionComposition, setActionComposition] = useState([] as string[])
    const [searchText, setSearchText] = useState('')
    const [searchedColumn, setSearchedColumn] = useState('')

    useEffect(() => {
        // TODO: перенести получение (помещение в редакс) магазинов во что-нибудь "общее"
        dispatch(commonActions.getShops())
        dispatch(undersupplyActions.changeCurrentSupplier(userCurrentSupplier))
        dispatch(undersupplyActions.getReasons())
        dispatch(
            undersupplyActions.changeStatus({
                id: 'undersupply',
                value: 'Недопоставка',
            })
        )
    }, [])

    useEffect(() => {
        if (currentSupplier.id !== '' && status.id !== '') {
            dispatch(
                undersupplyActions.getTableContent({
                    supplierCode: currentSupplier.id,
                    orderStatus: status.id,
                    startDate: startDate.dateString,
                    endDate: endDate.dateString,
                })
            )
        }
    }, [currentSupplier.id, status.id, startDate.moment, endDate.moment])

    useEffect(() => {
        if (status.id === 'arrivalExpected') {
            setActionComposition([])
        } else if (status.id === 'investigation') {
            setActionComposition(['accept', 'reject'])
        } else {
            setActionComposition(['accept', 'reject', 'investigation'])
        }
    }, [tableContent]) // status.id

    function defaultBatchParameters() {
        return [
            {
                id: 'default',
                value: 'текущего товара',
            },
        ]
    }

    function setBatchParameters(
        orderNumber: string,
        orderDate: string,
        nomenclatureCode: string,
        orderStatus: string,
        receiptDate: string,
        periodStart: string,
        periodEnd: string
    ) {
        getBatchParameters(
            orderNumber,
            orderDate,
            nomenclatureCode,
            orderStatus,
            receiptDate,
            periodStart,
            periodEnd
        ).then((batchParameters) => setActionBatchParameters(batchParameters))
    }

    async function getBatchParameters(
        orderNumber: string,
        orderDate: string,
        nomenclatureCode: string,
        orderStatus: string,
        receiptDate: string,
        periodStart: string,
        periodEnd: string
    ) {
        let batchParameters = defaultBatchParameters()
        let param = []
        param.push()
        await api
            .fetch(UNDERSUPPLY_BATCH_PARAMETRS, [
                orderNumber,
                orderDate,
                nomenclatureCode,
                orderStatus,
                receiptDate,
                periodStart,
                periodEnd,
            ])
            .then((resp) => {
                if (resp.data.quantityOfGoods > 1) {
                    batchParameters.push({
                        id: 'document',
                        value: 'всех товаров текущего заказа',
                    })
                }
                if (resp.data.quantityOfShops > 1) {
                    batchParameters.push({
                        id: 'shops',
                        value: 'всех магазинов',
                    })
                }
                if (resp.data.quantityOfDocuments > 1) {
                    batchParameters.push({
                        id: 'allDocuments',
                        value: 'текущего товара во всех заказа',
                    })
                }
            })
            .catch(() => {})
        return batchParameters
    }

    const getOrderStatus = () => {
        switch (actionType) {
            case 'accept':
                return 'confirmedBySupplier'
                break
            case 'reject':
                return 'notConfirmed'
                break
            case 'investigation':
                return 'investigation'
                break
            default:
                return ''
        }
    }

    const handleUserAction = (
        batchParameter: string,
        reason: string,
        comment: string
    ) => {
        const orderStatus = getOrderStatus()
        switch (batchParameter) {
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
            supplierCode: '',
            orderNumber: '',
            orderDate: '',
            shopCode: '',
            productCode: '',
            receiptDate: '',
            currentOrderStatus: '',
            periodStart: '',
            periodEnd: '',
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
        const shop: ShopsType | undefined = shops.find(
            (el: ShopsType) => el.value === rowProps.shop
        )
        const row: UndersupplyTableContentType | undefined = tableContent.find(
            (el: UndersupplyTableContentType) => el.key === rowProps.key
        )
        if (row === undefined || shop === undefined) return

        const requestData = orderStatusRequestStructure()
        requestData.orderNumber = row.orderNumber
        requestData.orderDate = row.orderDate
        requestData.shopCode = shop.id
        requestData.productCode = row.code
        requestData.orderStatus = orderStatus
        requestData.reasonCode = reasonId
        requestData.comment = comment

        changeOrderStatus(requestData).then((success) => {
            if (success) {
                const rowIndex = tableContent.indexOf(row)
                const newTableContent =
                    rowIndex === 0
                        ? tableContent.slice(1)
                        : [
                              ...tableContent.slice(0, rowIndex),
                              ...tableContent.slice(rowIndex + 1),
                          ]
                dispatch(undersupplyActions.loadTableContent(newTableContent))
            }
        })
    }

    const changeOrderStatusShops = (
        reasonId: string,
        comment: string,
        orderStatus: string
    ) => {
        const row: UndersupplyTableContentType | undefined = tableContent.find(
            (el: UndersupplyTableContentType) => el.key === rowProps.key
        )
        if (row === undefined) return

        const requestData = orderStatusRequestStructure()
        requestData.feature = 'shops'
        requestData.supplierCode = '224'
        requestData.productCode = row.code
        requestData.receiptDate = row.receiptDatePlan
        requestData.currentOrderStatus = 'undersupply'
        requestData.orderStatus = orderStatus
        requestData.reasonCode = reasonId
        requestData.comment = comment

        changeOrderStatus(requestData).then((success) => {
            if (success) {
                const newTableContent = tableContent.filter(
                    (el: UndersupplyTableContentType) =>
                        !(
                            el.code === row.code &&
                            el.receiptDatePlan === row.receiptDatePlan
                        )
                )
                dispatch(undersupplyActions.loadTableContent(newTableContent))
            }
        })
    }

    const changeOrderStatusDocument = (
        reasonId: string,
        comment: string,
        orderStatus: string
    ) => {
        const shop: ShopsType | undefined = shops.find(
            (el: ShopsType) => el.value === rowProps.shop
        )
        const row: UndersupplyTableContentType | undefined = tableContent.find(
            (el: UndersupplyTableContentType) => el.key === rowProps.key
        )
        if (row === undefined || shop === undefined) return

        const requestData = orderStatusRequestStructure()
        requestData.feature = 'document'
        requestData.supplierCode = '224'
        requestData.orderNumber = row.orderNumber
        requestData.orderDate = row.orderDate
        requestData.shopCode = shop.id
        requestData.receiptDate = row.receiptDatePlan
        requestData.currentOrderStatus = 'undersupply'
        requestData.periodStart = '01.01.0001'
        requestData.periodEnd = '01.01.0001'
        requestData.orderStatus = orderStatus
        requestData.reasonCode = reasonId
        requestData.comment = comment

        changeOrderStatus(requestData).then((success) => {
            if (success) {
                const newTableContent = tableContent.filter(
                    (el: UndersupplyTableContentType) =>
                        !(
                            el.orderNumber === row.orderNumber &&
                            el.orderDate === row.orderDate
                        )
                )
                dispatch(undersupplyActions.loadTableContent(newTableContent))
            }
        })
    }

    async function changeOrderStatus(data: OrderStatusChangeType) {
        dispatch(undersupplyActions.loading(true))
        let success = true
        await api
            .fetch(UNDERSUPPLY_CHANGE_ORDER_STATUS, [], data)
            .then((resp) => {
                if (resp.resultCode === 1) {
                    success = false
                    openNotification('error', 'Ошибка', resp.messages)
                }
                dispatch(undersupplyActions.loading(false))
            })
            .catch((resp) => {
                success = false
                dispatch(undersupplyActions.loading(false))
            })
        return success
    }

    const changeOrderStatusAllDocuments = (
        reasonId: string,
        comment: string,
        orderStatus: string
    ) => {
        const row: UndersupplyTableContentType | undefined = tableContent.find(
            (el: UndersupplyTableContentType) => el.key === rowProps.key
        )
        if (row === undefined) return

        const requestData = orderStatusRequestStructure()
        requestData.feature = 'allDocuments'
        requestData.supplierCode = '224'
        requestData.productCode = row.code
        requestData.receiptDate = row.receiptDatePlan
        requestData.currentOrderStatus = 'undersupply'
        requestData.periodStart = '01.01.0001'
        requestData.periodEnd = '01.01.0001'
        requestData.orderStatus = orderStatus
        requestData.reasonCode = reasonId
        requestData.comment = comment

        changeOrderStatus(requestData).then((success) => {
            if (success) {
                const newTableContent = tableContent.filter(
                    (el: UndersupplyTableContentType) =>
                        !(
                            el.code === row.code &&
                            el.receiptDatePlan === row.receiptDatePlan
                        )
                )
                dispatch(undersupplyActions.loadTableContent(newTableContent))
            }
        })
    }

    const openNotification = (
        type: string,
        message: string,
        description: string
    ) => {
        // @ts-ignore
        notification[type]({
            message: message,
            description: description,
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

    const handleActionOnClick = (
        row: UndersupplyTableContentType,
        type: string
    ) => {
        setBatchParameters(
            row.orderNumber,
            row.orderDate,
            row.code,
            status.id,
            row.receiptDatePlan,
            startDate.dateString,
            endDate.dateString
        )
        setActionType(type)
        setActionVisible(true)
        setRowProps(row)
    }

    return (
        <Fragment>
            <Spin size="large" spinning={loading} delay={300}>
                <div className="div-table">
                    <MenuTableSupplierContainer
                        currentSupplier={currentSupplier}
                        status={status}
                        startDate={startDate}
                        endDate={endDate}
                    />
                    <TableSupplierForm
                        tableContent={tableContent}
                        actionComposition={actionComposition}
                        handleSearch={handleSearch}
                        handleReset={handleReset}
                        handleActionOnClick={handleActionOnClick}
                    />
                </div>
                <UserActionContainer
                    actionVisible={actionVisible}
                    batchParameters={batchParameters}
                    setActionVisible={setActionVisible}
                    rowProps={rowProps}
                    handleUserAction={handleUserAction}
                    actionType={actionType}
                    openNotification={openNotification}
                />
            </Spin>
        </Fragment>
    )
}

export default TableSupplierContainer
