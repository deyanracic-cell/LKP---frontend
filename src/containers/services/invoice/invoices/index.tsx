import { Invoices } from 'components/services/invoice/invoices'
import { IInvoice, IInvoiceApi } from 'types/invoice'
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
    const [selectedRowIndex, setSelectedRowIndex] = useState(-1)

    const {
        response: invoicesResponse,
        performFetch: invoicesPerformFetch,
    } = useFetch(INVOICE_INVOICES)

    useEffect(() => {
        refreshTableInvoices()
    }, [currentSupplier.id, stateInvoices.period])

    useEffect(() => {
        if (stateInvoices.reLoadInvoices) {
            refreshTableInvoices()
            dispatch(invoicesActions.reLoadInvoices(false))
        }
    }, [stateInvoices.reLoadInvoices])

    const refreshTableInvoices = () => {
        if (currentSupplier.id !== '') {
            setLoading(true)
            const queryString = objToQueryString({
                supplier_id: currentSupplier.id,
                date_from: stateInvoices.period.startDate.moment.format("YYYY-MM-DD"),
                date_to: stateInvoices.period.endDate.moment.format("YYYY-MM-DD"),
                error: 'true'
            });
            invoicesPerformFetch({
                parameters: ['/?'+queryString]
            })
        }
    }

    const getRowData = (element:IInvoiceApi) => {           
        return Object.assign(element, {
                key: element.id,
                date: moment(element.date, moment.ISO_8601).format('DD.MM.YYYY'),
                supplierInvoiceDate: moment(element.date, moment.ISO_8601).format('DD.MM.YYYY')
            }) as IInvoice
    }

    const getTableContent = (data:IInvoiceApi[]) => {
        let tableContent: IInvoice[] =[]
        data.forEach((element: IInvoiceApi, index) => {   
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
        dispatch(invoicesActions.setInvoices(getTableContent(checkResult.data as IInvoiceApi[])))
        setLoading(false)
    }, [invoicesResponse])
    
    const rowOnClick = useCallback((record: IInvoice, rowIndex: number) => {
        setSelectedRowIndex(rowIndex)
        dispatch(invoicesActions.getInvoiceData(record.id))
    }, [dispatch])
    

    return (
                <Invoices 
                    invoices={stateInvoices.invoices}
                    rowOnClick={rowOnClick}
                    loading={loading}
                    selectedRowIndex={selectedRowIndex}
                />
    )
}
