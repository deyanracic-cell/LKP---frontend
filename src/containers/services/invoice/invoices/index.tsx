import { Invoices } from 'components/services/invoice/invoices'
<<<<<<< HEAD
import {
    IInvoice,
    IInvoiceApi,
    IInvoicesApi,
    IInvoicesFiltersApi,
    IInvoicesTableFilters,
    IRegisterItemsData,
} from 'types/invoice'
=======
import { IInvoice, IInvoiceApi, IInvoicesApi, IInvoicesFiltersApi, IInvoicesFiltersQueryApi, IInvoicesQueryApi, IInvoicesTableFilters, IRegisterItemsData } from 'types/invoice'
>>>>>>> 26ad349f1ec8f65b24e6fc0b7125470f3d6ceabe
import React, { useState, useEffect, useCallback } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { IRootState } from 'redux/reducers/state'
import { objToQueryString, useFetch } from 'hooks'
import { INVOICE_INVOICES, INVOICE_INVOICES_FILTERS } from 'modules/endpoints'
import { checkFetchResponse, openNotification } from 'modules/common'
import { invoicesActions } from 'redux/actions/invoices'
import moment from 'moment'

export const InvoicesContainer: React.FC = () => {
    const dispatch = useDispatch()
    const currentSupplier = useSelector(
        (state: IRootState) => state.user.currentSupplier
    )
    const stateInvoices = useSelector((state: IRootState) => state.invoices)

    const [loading, setLoading] = useState(false)

    const { response: invoicesResponse, performFetch: invoicesPerformFetch } =
        useFetch(INVOICE_INVOICES)

    const {
        response: invoicesFiltersResponse,
        performFetch: invoicesFiltersPerformFetch,
    } = useFetch(INVOICE_INVOICES_FILTERS)

    const [scroll, setScroll] = useState(10)
    const [totalPages, setTotalPages] = useState(1)
    const [pageSize, setPageSize] = useState(1)
    const [filteredValue, setFilteredValue] = useState(
        null as null | IInvoicesTableFilters
    )
    const [sortInfo, setSortInfo] = useState(null as null | any)

    useEffect(() => {
        if (stateInvoices.reLoadInvoices) {
            refreshTableInvoices()
            dispatch(invoicesActions.reLoadInvoices(false))
        }
    }, [stateInvoices.reLoadInvoices])

    const refreshTableInvoices = () => {
        dispatch(invoicesActions.setInvoicesFiltersLoading(true))
<<<<<<< HEAD
        const queryString = objToQueryString({
            supplier_id: currentSupplier.id,
            date_from:
                stateInvoices.period.startDate.moment.format('YYYY-MM-DD'),
            date_to: stateInvoices.period.endDate.moment.format('YYYY-MM-DD'),
=======
        const queryParams: IInvoicesFiltersQueryApi = {
            supplierId: currentSupplier.id,
            dateFrom: stateInvoices.period.startDate.moment.format("YYYY-MM-DD"),
            dateTo: stateInvoices.period.endDate.moment.format("YYYY-MM-DD"),
>>>>>>> 26ad349f1ec8f65b24e6fc0b7125470f3d6ceabe
            error: stateInvoices.errorsChk,
        }
        invoicesFiltersPerformFetch({
<<<<<<< HEAD
            parameters: ['/?' + queryString],
        })

        let divCom = document.getElementsByClassName('invoices')[0]
        let divTbl = document.getElementById('invoice-table')
        let yDivComm = 0
=======
            parameters: ['/?'+objToQueryString(queryParams)]
        })

        const divCom= document.getElementsByClassName('invoices')[0]
        const divTbl = document.getElementById('invoice-table')
        let yDivComm = 0 
>>>>>>> 26ad349f1ec8f65b24e6fc0b7125470f3d6ceabe
        let tHeaderBottom = 0
        let yDivPag = 0
        let divPag
        if (divCom) {
            if (divTbl) {
<<<<<<< HEAD
                let tHeader =
                    divTbl.getElementsByClassName('ant-table-thead')[0]
=======
                const tHeader = divTbl.getElementsByClassName("ant-table-thead")[0]
>>>>>>> 26ad349f1ec8f65b24e6fc0b7125470f3d6ceabe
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
<<<<<<< HEAD
        let heightScroll = yDivComm - tHeaderBottom - yDivPag - 5
        let page = Math.floor(heightScroll / 39)
=======
        const heightScroll = yDivComm-tHeaderBottom-yDivPag-5
        const page = Math.floor(heightScroll/39)
>>>>>>> 26ad349f1ec8f65b24e6fc0b7125470f3d6ceabe

        setPageSize(page)
        setScroll(heightScroll)
        setFilteredValue(null)
        setSortInfo(null)
        refreshTablePageInvoices(0, page, false)
    }

<<<<<<< HEAD
    const refreshTablePageInvoices = (
        offset: any,
        limit: any,
        params:
            | {
                  filters: IInvoicesTableFilters
                  order: { field: string; dir: string } | null
              }
            | false
    ) => {
        if (currentSupplier.id !== '') {
            setLoading(true)
            let query = {
                supplier_id: currentSupplier.id,
                date_from:
                    stateInvoices.period.startDate.moment.format('YYYY-MM-DD'),
                date_to:
                    stateInvoices.period.endDate.moment.format('YYYY-MM-DD'),
                error: stateInvoices.errorsChk,
                offset: offset,
                limit: limit,
            }
            if (params && params.order) {
                //@ts-ignore
                query.sort = params.order.field + '+' + params.order.dir
            }
            if (params && params.filters) {
                if (params.filters.firm) {
                    //@ts-ignore
                    query.firms = params.filters.firm.join(',')
                }
                if (params.filters.city) {
                    //@ts-ignore
                    query.cities = params.filters.city.join(',')
                }
                if (params.filters.store) {
                    //@ts-ignore
                    query.stores = params.filters.store.join(',')
                }
                if (params.filters.storeFormat) {
                    //@ts-ignore
                    query.store_formats = params.filters.storeFormat.join(',')
                }
                if (params.filters.storage) {
                    //@ts-ignore
                    query.storages = params.filters.storage.join(';')
                }
                if (params.filters.errors) {
                    //@ts-ignore
                    query.errors = params.filters.errors.join(',')
                }
                if (params.filters.status) {
                    //@ts-ignore
                    query.statuses = params.filters.status.join(',')
                }
            }
=======
    const refreshTablePageInvoices = useCallback((offset:any, limit:any, params: {filters: IInvoicesTableFilters, order: {field:string, dir: string} | null} | false) => {
        if (currentSupplier.id !== '') {
            setLoading(true)
            const query: IInvoicesQueryApi = {
                supplierId: currentSupplier.id,
                dateFrom: stateInvoices.period.startDate.moment.format("YYYY-MM-DD"),
                dateTo: stateInvoices.period.endDate.moment.format("YYYY-MM-DD"),
                error: stateInvoices.errorsChk,
                offset: offset,
                limit: limit,
                sort: (params && params.order ? params.order.field+'+'+params.order.dir : ''),
                firms: (params && params.filters && params.filters.firm ? params.filters.firm.join(',') : ''),
                cities: (params && params.filters && params.filters.city ? params.filters.city.join(',') : ''),
                stores: (params && params.filters && params.filters.store ? params.filters.store.join(',') : ''),
                storeFormat: (params && params.filters && params.filters.storeFormat ? params.filters.storeFormat.join(',') : ''),
                storages: (params && params.filters && params.filters.storage ? params.filters.storage.join(',') : ''),
                errors: (params && params.filters && params.filters.errors ? params.filters.errors.join(',') : ''),
                statuses: (params && params.filters && params.filters.status ? params.filters.status.join(',') : ''),
            };
>>>>>>> 26ad349f1ec8f65b24e6fc0b7125470f3d6ceabe
            const queryString = objToQueryString(query)
            invoicesPerformFetch({
                parameters: ['/?' + queryString],
            })
        }
<<<<<<< HEAD
    }
    const handleChange = (
        pagination: any,
        filters: IInvoicesTableFilters,
        sorter: any
    ) => {
        const offset =
            pagination.current * pagination.pageSize - pagination.pageSize
        const limit = pagination.pageSize
=======
    },[currentSupplier.id, invoicesPerformFetch, stateInvoices.errorsChk, stateInvoices.period.endDate.moment, stateInvoices.period.startDate.moment])
    
    const handleChange = (pagination:any, filters:IInvoicesTableFilters, sorter:any) => {
        const offset = pagination.current * pagination.pageSize - pagination.pageSize;
        const limit = pagination.pageSize;
>>>>>>> 26ad349f1ec8f65b24e6fc0b7125470f3d6ceabe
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

        refreshTablePageInvoices(offset, limit, params)
    }

<<<<<<< HEAD
    const getRowData = (element: IInvoiceApi) => {
        return {
            key: element.id,
            id: element.id,
            number: element.number,
            date: moment(element.date, moment.ISO_8601).format('DD.MM.YYYY'),
            fullDate: element.date,
            sum: element.sum,
            vatAmount: element.vatAmount,
            supplierInvoiceNumber: element.supplierInvoiceNumber,
            supplierInvoiceDate: moment(
                element.supplierInvoiceDate,
                moment.ISO_8601
            ).format('DD.MM.YYYY'),
            supplierInvoiceSum: element.supplierInvoiceSum,
            supplierInvoiceVatAmount: element.supplierInvoiceVatAmount,
            firm: element.firm,
            city: element.city,
            store: element.store,
            storeFormat: element.storeFormat,
            storage: element.storage,
            errors: element.errors,
            status: element.status,
            paymentOrders: element.paymentOrders,
            paymentSuspended: element.paymentSuspended,
            payer: element.payer,
            items: element.items,
        } as IInvoice
    }

    const getTableContent = (data: IInvoicesApi) => {
        let tableContent: IInvoice[] = []
        data.invoices.forEach((element: IInvoiceApi, index) => {
=======
    const getRowData = (element:IInvoiceApi) => {           
        const data: IInvoice = {
                key: element.id,
                id: element.id,
                number: element.number,
                date: moment(element.date, moment.ISO_8601).format('DD.MM.YYYY'),
                fullDate: element.date,
                sum: element.sum,
                vatAmount: element.vatAmount,
                supplierInvoiceNumber: element.supplierInvoiceNumber,
                supplierInvoiceDate: moment(element.supplierInvoiceDate, moment.ISO_8601).format('DD.MM.YYYY'),
                supplierInvoiceSum: element.supplierInvoiceSum,
                supplierInvoiceVatAmount: element.supplierInvoiceVatAmount,
                firm: element.firm,
                city: element.city,
                store: element.store,
                storeFormat: element.storeFormat,
                storage: element.storage,
                errors: element.errors,
                status: element.status,
                paymentOrders: element.paymentOrders,
                paymentSuspended: element.paymentSuspended,
                payer: element.payer,
                items: element.items
            }
        return data
    }

    const getTableContent = (data:IInvoicesApi) => {
        const tableContent: IInvoice[] =[]
        data.invoices.forEach((element: IInvoiceApi, index) => {   
>>>>>>> 26ad349f1ec8f65b24e6fc0b7125470f3d6ceabe
            tableContent.push(getRowData(element))
        })
        return tableContent
    }

    useEffect(() => {
        const checkResult = checkFetchResponse(invoicesResponse)
        if (checkResult.loading) return
        if (checkResult.error) {
            setLoading(false)
            openNotification(
                'error',
                'Ошибка получения списка Приходных накладных',
                checkResult.message
            )
            return
        }
        if (checkResult.data === undefined) return
        const data = checkResult.data as IInvoicesApi
        dispatch(invoicesActions.setInvoices(getTableContent(data)))
        setTotalPages(data.totalCount)
        setLoading(false)
    }, [invoicesResponse])

    useEffect(() => {
        const checkResult = checkFetchResponse(invoicesFiltersResponse)
        if (checkResult.loading) return
        if (checkResult.error) {
            dispatch(invoicesActions.setInvoicesFiltersLoading(false))
            openNotification(
                'error',
                'Ошибка получения фильтров',
                checkResult.message
            )
            return
        }
        if (checkResult.data === undefined) return
<<<<<<< HEAD
        let data = checkResult.data as IInvoicesFiltersApi
        dispatch(
            invoicesActions.setInvoicesFilters({ ...data, loading: false })
        )
    }, [invoicesFiltersResponse])

    const rowOnClick = useCallback(
        (record: IInvoice, rowIndex: number) => {
            dispatch(invoicesActions.setSelectedRowKeyInvoices(record.key))
            if (stateInvoices.createRegister || stateInvoices.editRegister) {
                //если режим создания реестра - переносим документ
                if (!record.paymentSuspended) {
                    openNotification(
                        'error',
                        'Ошибка',
                        'Пожалуйста, добавьте в реестр Приходную накладную с ошибками!'
                    )
                    return false
                }
                let newData = {
=======
        const data = checkResult.data as IInvoicesFiltersApi
        dispatch(invoicesActions.setInvoicesFilters({...data, loading: false}))
    }, [invoicesFiltersResponse])
    
    const rowOnClick = useCallback((record: IInvoice, rowIndex: number) => { 
        if (stateInvoices.createRegister || stateInvoices.editRegister){
            if (!record.paymentSuspended){
                openNotification('error', 'Ошибка','Пожалуйста, выберите для добавления в реестр Приходную накладную с ошибками!')
                return false;
            }
            const index = stateInvoices.selectedRowInvoicesKeyForRegisterData.indexOf(record.key)
            const newArr=[...stateInvoices.selectedRowInvoicesKeyForRegisterData]
            const newData = {
>>>>>>> 26ad349f1ec8f65b24e6fc0b7125470f3d6ceabe
                    invoiceId: record.id,
                    invoiceNumber: record.number,
                    invoiceDate: record.fullDate,
                    supplierInvoiceNumber: record.supplierInvoiceNumber,
<<<<<<< HEAD
                    //проверяем все документы чтоб с ошибкой, но чтоб красным не подсвечивались в таблице
                    // errors: false
                    errors: record.paymentSuspended,
                } as IRegisterItemsData
                dispatch(invoicesActions.addNewRegisterData(newData))
            } else {
                //режим просмотра ТТН
                dispatch(invoicesActions.showRegisterData(false))
                dispatch(invoicesActions.showInvoiceData(true))
                dispatch(invoicesActions.getInvoiceData(record.id))
            }
        },
        [dispatch, stateInvoices.createRegister, stateInvoices.editRegister]
    )

    const rowInfoClick = useCallback(
        (record: IInvoice) => {
            dispatch(invoicesActions.getInvoiceData(record.id))
            if (stateInvoices.createRegister || stateInvoices.editRegister) {
                dispatch(invoicesActions.showModalInvoiceData(true))
            } else {
                dispatch(invoicesActions.setSelectedRowKeyInvoices(record.key))
                dispatch(invoicesActions.showRegisterData(false))
                dispatch(invoicesActions.showInvoiceData(true))
            }
        },
        [dispatch, stateInvoices.createRegister, stateInvoices.editRegister]
    )

    // const rowOnDoubleClick = useCallback((record: IInvoice, rowIndex: number) => {
    //     if (stateInvoices.createRegister){
    //         let newData = {...stateInvoices.newRegisterData, record}
    //         dispatch(invoicesActions.loadNewRegisterData(newData))

    //     }
    // }, [dispatch])

    return (
        <Invoices
            invoices={stateInvoices.invoices}
            invoicesFilters={stateInvoices.invoicesFilters}
            rowOnClick={rowOnClick}
            loading={loading}
            selectedRowKey={stateInvoices.selectedRowInvoicesKey}
            scroll={scroll}
            totalPages={totalPages}
            handleChange={handleChange}
            pageSize={pageSize}
            setPageSize={setPageSize}
            filteredValue={filteredValue}
            sortInfo={sortInfo}
            rowInfoClick={rowInfoClick}
            // rowOnDoubleClick={rowOnDoubleClick}
        />
=======
                    errors: record.paymentSuspended 
                } as IRegisterItemsData  
            if (index !== -1){
                newArr.splice(index,1)
                dispatch(invoicesActions.delSelectedRowInvoiceRegisterItem(newData)) 
                
            }
            else{
                if (stateInvoices.newRegisterData.some((st: IRegisterItemsData) => st.invoiceId === newData.invoiceId)){
                    openNotification('error', 'Ошибка', 'Документ уже добавлен в реестр')
                    return
                }
                dispatch(invoicesActions.addSelectedRowInvoiceRegisterItem(newData)) 
                newArr.push(record.key)
            }
            dispatch(invoicesActions.setSelectedRowKeyInvoicesForRegisterData(newArr)) 
        }
        else{
            //режим просмотра ТТН
            dispatch(invoicesActions.setSelectedRowKeyInvoices(record.key)) 
            dispatch(invoicesActions.showRegisterData(false))
            dispatch(invoicesActions.showInvoiceData(true))
            dispatch(invoicesActions.getInvoiceData(record.id))
        }
    }, [dispatch, stateInvoices.createRegister, stateInvoices.editRegister, stateInvoices.newRegisterData, stateInvoices.selectedRowInvoicesKeyForRegisterData])
    
    const rowInfoClick = useCallback((record: IInvoice) => {
        dispatch(invoicesActions.getInvoiceData(record.id))
        if (stateInvoices.createRegister || stateInvoices.editRegister){
            dispatch(invoicesActions.showModalInvoiceData(true))
        }
        else{
            // dispatch(invoicesActions.setSelectedRowKeyInvoices(record.key))  
            dispatch(invoicesActions.showRegisterData(false))
            dispatch(invoicesActions.showInvoiceData(true))
        }
    }, [dispatch, stateInvoices.createRegister, stateInvoices.editRegister])    


    return (
            <Invoices 
                invoices={stateInvoices.invoices}
                invoicesFilters={stateInvoices.invoicesFilters}
                rowOnClick={rowOnClick}
                loading={loading}
                selectedRowKey={stateInvoices.selectedRowInvoicesKey}
                selectedRowKeyForRegisterData={stateInvoices.selectedRowInvoicesKeyForRegisterData}
                createRegister={stateInvoices.createRegister}
                editRegister={stateInvoices.editRegister}
                scroll={scroll}
                totalPages={totalPages}
                handleChange={handleChange}
                pageSize={pageSize}
                setPageSize={setPageSize}
                filteredValue={filteredValue}
                sortInfo={sortInfo}
                rowInfoClick={rowInfoClick}
            />
>>>>>>> 26ad349f1ec8f65b24e6fc0b7125470f3d6ceabe
    )
}
