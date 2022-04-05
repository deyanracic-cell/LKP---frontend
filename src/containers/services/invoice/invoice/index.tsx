import { Invoice } from 'components/services/invoice/invoice'
import React, { Fragment, useCallback } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { invoicesActions } from 'redux/actions/invoices'
import { IRootState } from 'redux/reducers/state'

export const InvoiceDataContainer: React.FC = () => {
    const stateInvoices = useSelector((state: IRootState) => state.invoices)
    const dispatch = useDispatch()
    
    const closeInvoiceData = useCallback(() => {
        // dispatch(invoicesActions.showModalInvoiceData(false))
    }, [dispatch])
    
    return (
        <Fragment>
            {stateInvoices.showInvoiceData  && (
                <Invoice 
                    invoice={stateInvoices.invoiceData}
                    loading={stateInvoices.loadingInvoice}
                    divId="invoice-data"
                    closeInvoiceData={closeInvoiceData}
                />
            )}
        </Fragment>
    )
}
