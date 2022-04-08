import { Modal } from 'antd'
import { Invoice } from 'components/services/invoice/invoice'
import { getScrollPaginationTable } from 'modules/utils'
import React, { Fragment, useCallback, useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { invoicesActions } from 'redux/actions/invoices'
import { IRootState } from 'redux/reducers/state'
import './styles.css'

export const InvoiceDataModalContainer: React.FC = () => {
    const stateInvoices = useSelector((state: IRootState) => state.invoices)
    const dispatch = useDispatch()
    const [scroll, setScroll] = useState(0)
    const divId = 'modal-invoice-data'
    
    const closeInvoiceData = useCallback(() => {
        dispatch(invoicesActions.showModalInvoiceData(false))
        dispatch(invoicesActions.loadInvoiceData(null))
    }, [dispatch])

    useEffect(() => {
        if (stateInvoices.showModalInvoiceData){
            setTimeout(() =>{
            const yScroll = getScrollPaginationTable('', divId+'table', 'div-after', divId).scroll
            if (yScroll)
                setScroll(yScroll)

            },500)
        }
    }, [stateInvoices.showModalInvoiceData, stateInvoices.invoiceData])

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
            destroyOnClose={true}
        >
            <Invoice 
                invoice={stateInvoices.invoiceData}
                loading={stateInvoices.loadingInvoice}
                divId={divId}
                closeInvoiceData={closeInvoiceData}
                scroll={scroll}
            />
        </Modal>
    )
}
