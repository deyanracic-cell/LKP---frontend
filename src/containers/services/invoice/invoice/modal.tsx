import { Modal } from 'antd'
import { Invoice } from 'components/services/invoice/invoice'
import React, { Fragment } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { invoicesActions } from 'redux/actions/invoices'
import { IRootState } from 'redux/reducers/state'
import './styles.css'

export const InvoiceDataModalContainer: React.FC = () => {
    const stateInvoices = useSelector((state: IRootState) => state.invoices)
    const dispatch = useDispatch()
    return (            
        <Modal
            className="modal info-invoice"            
            centered
            keyboard={false}
            maskClosable={false}
            getContainer={false}
            visible={stateInvoices.showModalInvoiceData}
            footer={null}
            onCancel={() => {
                dispatch(invoicesActions.showModalInvoiceData(false))
            }
            }
        >
            <Invoice 
                invoice={stateInvoices.invoiceData}
                loading={stateInvoices.loadingInvoice}
            />
        </Modal>
    )
}
