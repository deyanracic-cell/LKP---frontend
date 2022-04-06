import { Modal } from 'antd'
import { Invoice } from 'components/services/invoice/invoice'
import React, { Fragment, useCallback } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { invoicesActions } from 'redux/actions/invoices'
import { IRootState } from 'redux/reducers/state'
import './styles.css'

export const InvoiceDataModalContainer: React.FC = () => {
    const stateInvoices = useSelector((state: IRootState) => state.invoices)
    const dispatch = useDispatch()
    
    const closeInvoiceData = useCallback(() => {
        dispatch(invoicesActions.showModalInvoiceData(false))
        dispatch(invoicesActions.loadInvoiceData(null))
    }, [dispatch])

    return (            
        <Modal
            className="modal info-invoice"            
            centered
            keyboard={false}
            maskClosable={true}
            getContainer={false}
            visible={stateInvoices.showModalInvoiceData}
            footer={null}
            closable={false}
            onCancel={closeInvoiceData}
        >
            <Invoice 
                invoice={stateInvoices.invoiceData}
                loading={stateInvoices.loadingInvoice}
                divId="modal-invoice-data"
                closeInvoiceData={closeInvoiceData}
            />
        </Modal>
    )
}
