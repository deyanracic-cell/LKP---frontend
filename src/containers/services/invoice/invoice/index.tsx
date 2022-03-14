import { Invoice } from 'components/services/invoice/invoice'
import React, { Fragment } from 'react'
import { useSelector } from 'react-redux'
import { IRootState } from 'redux/reducers/state'
import './styles.css'

export const InvoiceDataContainer: React.FC = () => {
    const stateInvoices = useSelector((state: IRootState) => state.invoices)
    return (
        <Fragment>
            {stateInvoices.showInvoiceData && stateInvoices.invoiceData  && (
                <Invoice 
                    invoice={stateInvoices.invoiceData}
                    loading={stateInvoices.loadingInvoice}
                />
            )}
        </Fragment>
    )
}
