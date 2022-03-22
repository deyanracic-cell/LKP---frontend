import { Invoices } from 'components/services/invoice/invoices'
import { IInvoice, IInvoiceApi, IInvoicesApi } from 'types/invoice'
import React, { useState, useEffect, useCallback } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { IRootState } from 'redux/reducers/state'
import './styles.css'
import { objToQueryString, useFetch } from 'hooks'
import { INVOICE_INVOICES } from 'modules/endpoints'
import { checkFetchResponse, openNotification } from 'modules/common'
import { invoicesActions } from 'redux/actions/invoices'
import moment from 'moment'

export const InvoicesContainer: React.FC = () => {
    const dispatch = useDispatch()
    const currentSupplier = useSelector((state: IRootState) => state.user.currentSupplier)
    const stateInvoices = useSelector((state: IRootState) => state.invoices)
    
    const [loading, setLoading] = useState(false)    
    const [selectedRowKey, setSelectedRowKey] = useState('None')

    const {
        response: invoicesResponse,
        performFetch: invoicesPerformFetch,
    } = useFetch(INVOICE_INVOICES)

    useEffect(() => {
        refreshTableInvoices(0,10)
    }, [currentSupplier.id, stateInvoices.period])

    
    const [scroll, setScroll] = useState(10)
    const [totalPages, setTotalPages] = useState(1);
    // const [loading, setLoading] = useState(false);

    useEffect(() => {       
        //т.к. блок с пагинацией отсраивается в самый последний момент, скролл рассчитывается только так 
        let divCom= document.getElementsByClassName('invoices')[0]
        let divTbl = document.getElementById('invoice-table')
        let yDivComm = 0 
        let tHeaderBottom = 0
        let yDivPag = 0 
        // let divTr
        let divPag
        if(divCom){
            if (divTbl) {
                let tHeader = divTbl.getElementsByClassName("ant-table-thead")[0]
                // divTr = divTbl.getElementsByClassName('ant-table-row')
                if (tHeader) {
                    tHeaderBottom = tHeader.getBoundingClientRect().height
                }
                divPag = divCom.getElementsByClassName('ant-table-pagination')[0]
                if (divPag) {
                    yDivPag = divPag.getBoundingClientRect().height
                }
            }
            yDivComm = divCom.getBoundingClientRect().height  
        }
        let heightScroll = yDivComm-tHeaderBottom-yDivPag-5
        // if (divTr && divTr?.length) {
        //     let hTr = divTr[0].clientHeight
        //     setPageSize(Math.floor((heightScroll) / hTr))
        // }
        setScroll(heightScroll)
    }, [stateInvoices.invoices])

    useEffect(() => {
        if (stateInvoices.reLoadInvoices) {
            refreshTableInvoices(0,10)
            dispatch(invoicesActions.reLoadInvoices(false))
        }
    }, [stateInvoices.reLoadInvoices])

    const refreshTableInvoices = (offset:any, limit:any, params:any = false) => {
        if (currentSupplier.id !== '') {
            setLoading(true)
            let query = {
                supplier_id: currentSupplier.id,
                date_from: stateInvoices.period.startDate.moment.format("YYYY-MM-DD"),
                date_to: stateInvoices.period.endDate.moment.format("YYYY-MM-DD"),
                error: stateInvoices.errorsChk,
                offset: offset,
                limit: limit
            };
            if(params && params.order) {
                //@ts-ignore
                query.sort = params.order.field+'+'+params.order.dir;
              }
            const queryString = objToQueryString(query)
            invoicesPerformFetch({
                parameters: ['/?'+queryString]
            })
        }
    }
    const handleChange = (pagination:any, filters:any, sorter:any) => {
        const offset = pagination.current * pagination.pageSize - pagination.pageSize;
        const limit = pagination.pageSize;
        const params = {};
      
        if (sorter.hasOwnProperty("column")) {
            //@ts-ignore
          params.order = { field: sorter.field, dir: sorter.order === 'ascend' ? 'asc' : 'desc' };
        }
      
        refreshTableInvoices(offset, limit, params);
      };

    const getRowData = (element:IInvoiceApi) => {           
        return {
                key: element.id,
                id: element.id,
                number: element.number,
                date: moment(element.date, moment.ISO_8601).format('DD.MM.YYYY'),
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
                payer: element.payer,
                items: element.items} as IInvoice
    }

    const getTableContent = (data:IInvoicesApi) => {
        let tableContent: IInvoice[] =[]
        data.invoices.forEach((element: IInvoiceApi, index) => {   
            tableContent.push(getRowData(element))
        })
        return tableContent
    }


    useEffect(() => {
        const checkResult = checkFetchResponse(invoicesResponse)
        if (checkResult.loading) return
        if (checkResult.error) {
            setLoading(false)
            openNotification('error', 'Ошибка', checkResult.message)
            return
        }
        if (checkResult.data === undefined) return
        let data = checkResult.data as IInvoicesApi
        dispatch(invoicesActions.setInvoices(getTableContent(data)))
        setTotalPages(data.totalCount);
        setLoading(false)
    }, [invoicesResponse])
    
    const rowOnClick = useCallback((record: IInvoice, rowIndex: number) => {
        setSelectedRowKey(record.key) 
        dispatch(invoicesActions.showRegisterData(false))
        dispatch(invoicesActions.showInvoiceData(true))
        dispatch(invoicesActions.getInvoiceData(record.id))
    }, [dispatch])
    

    return (
            <Invoices 
                invoices={stateInvoices.invoices}
                rowOnClick={rowOnClick}
                loading={loading}
                selectedRowKey={selectedRowKey}
                scroll={scroll}
                totalPages={totalPages}
                handleChange={handleChange}
            />
    )
}
