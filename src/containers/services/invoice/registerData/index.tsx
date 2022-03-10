import { IInvoiceApi } from 'types/invoice'
import React, { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { IRootState } from 'redux/reducers/state'
import './styles.css'
import { objToQueryString, useFetch } from 'hooks'
import { INVOICE_INVOICES } from 'modules/endpoints'
import { checkFetchResponse, openNotification } from 'modules/common'
import { Spin } from 'antd'
import { RegisterData } from 'components/services/invoice/registerData'

export const RegisterDataContainer: React.FC = () => {
    const dispatch = useDispatch()
    const currentSupplier = useSelector((state: IRootState) => state.user.currentSupplier)
    const stateInvoices = useSelector((state: IRootState) => state.invoices)
    
    const [tableContent, setTableContent] = useState([])
    const [loading, setLoading] = useState(false)

    const {
        response: invoicesResponse,
        performFetch: invoicesPerformFetch,
    } = useFetch(INVOICE_INVOICES)

    useEffect(() => {
        refreshTableInvoices()
    }, [currentSupplier.id, stateInvoices.period])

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

    useEffect(() => {
        const checkResult = checkFetchResponse(invoicesResponse)
        if (checkResult.loading) return
        if (checkResult.error) {
            setLoading(false)
            openNotification('error', 'Ошибка', checkResult.message)
            return
        }
        if (checkResult.data === undefined) return
        //@ts-ignore
        setTableContent(checkResult.data as IInvoiceApi[])
        setLoading(false)
    }, [invoicesResponse])
    

    return (
            <Spin size="large" spinning={loading}>
                <RegisterData 
                    data={tableContent}
                />
             </Spin> 
    )
}
