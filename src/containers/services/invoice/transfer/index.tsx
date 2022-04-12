import { TransferComponent } from 'components/services/invoice/transfer'
import React, { Fragment, useCallback } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { invoicesActions } from 'redux/actions/invoices'
import { IRootState } from 'redux/reducers/state'

export const TransferContainer: React.FC = () => {
    const dispatch = useDispatch()
    const stateInvoices = useSelector((state: IRootState) => state.invoices)
    
    const addInvoicesRowsRegister = useCallback(() => {
        dispatch(invoicesActions.addNewRegisterData(stateInvoices.selectedRowInvoicesForNewRegisterData)) 
    }, [dispatch, stateInvoices.selectedRowInvoicesForNewRegisterData])

    return <Fragment>
                {(stateInvoices.createRegister || stateInvoices.editRegister)  && (
                    <TransferComponent 
                    addInvoicesRowsRegister={addInvoicesRowsRegister}
                    />
                )}
                </Fragment>
    
}
