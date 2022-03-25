import React, { Fragment, useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { IRootState } from 'redux/reducers/state'
import './styles.css'
import { RegisterData } from 'components/services/invoice/registerData'
import { IRegisterItemsData } from 'types'

export const RegisterDataContainer: React.FC = () => {
    const stateInvoices = useSelector((state: IRootState) => state.invoices)
    const [data, setData] = useState(undefined as IRegisterItemsData[] | undefined)


    useEffect(() => {
        if(stateInvoices.createRegister){
            setData(stateInvoices.newRegisterData.length > 0 ? stateInvoices.newRegisterData : undefined)
        }
        else{
            setData(stateInvoices.registerData ? stateInvoices.registerData.items : undefined)
        }

    }, [stateInvoices.createRegister, stateInvoices.newRegisterData, stateInvoices.registerData])

    return (
        <Fragment>
            {stateInvoices.showRegisterData  && (
            // {stateInvoices.showRegisterData && stateInvoices.registerData  && (
                <RegisterData 
                    // register={stateInvoices.registerData}
                    // newRegisterData={stateInvoices.newRegisterData}
                    createRegister={stateInvoices.createRegister}
                    loading={stateInvoices.loadingRegister}
                    data={data}
                />
            )}
        </Fragment>
    )
}
