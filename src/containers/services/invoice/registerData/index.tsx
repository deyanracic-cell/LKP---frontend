import React, { Fragment } from 'react'
import { useSelector } from 'react-redux'
import { IRootState } from 'redux/reducers/state'
import './styles.css'
import { RegisterData } from 'components/services/invoice/registerData'

export const RegisterDataContainer: React.FC = () => {
    const stateInvoices = useSelector((state: IRootState) => state.invoices)
    return (
        <Fragment>
            {stateInvoices.showRegisterData  && (
            // {stateInvoices.showRegisterData && stateInvoices.registerData  && (
                <RegisterData 
                    register={stateInvoices.registerData}
                    loading={stateInvoices.loadingRegister}
                />
            )}
        </Fragment>
    )
}
