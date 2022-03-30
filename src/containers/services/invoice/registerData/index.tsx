import React, { Fragment, useCallback, useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { IRootState } from 'redux/reducers/state'
import { RegisterData } from 'components/services/invoice/registerData'
import { IRegisterAddBodyApi, IRegisterItemsData, IRegisterStatusDataApi } from 'types'
import { invoicesActions } from 'redux/actions/invoices'
import { useFetch } from 'hooks'
import {  INVOICE_REGISTER_SAVE } from 'modules/endpoints'
import { message } from 'antd'
import { checkFetchResponse } from 'modules/common'
import { printRegisterData } from 'modules/print/register'

export const RegisterDataContainer: React.FC = () => {
    const stateInvoices = useSelector((state: IRootState) => state.invoices)
    const currentSupplier = useSelector((state: IRootState) => state.user.currentSupplier)
    const [data, setData] = useState(undefined as IRegisterItemsData[] | undefined)
    const [needPrintAfterSave, setNeedPrintAfterSave] = useState(false)
    const dispatch = useDispatch()

    const {
        response: saveRegisterResponse,
        performFetch: saveRegisterPerformFetch,
    } = useFetch(INVOICE_REGISTER_SAVE)

    useEffect(() => {
        if(stateInvoices.createRegister){
            setData(stateInvoices.newRegisterData.length > 0 ? stateInvoices.newRegisterData : undefined)
        }
        else{
            setData(stateInvoices.registerData ? stateInvoices.registerData.items : undefined)
        }

    }, [stateInvoices.createRegister, stateInvoices.newRegisterData, stateInvoices.registerData])
    
    const rowDelClick = useCallback((record: IRegisterItemsData) => {
        dispatch(invoicesActions.delNewRegisterData(record))
    }, [dispatch])
    
    const cancelRegisterClick = useCallback(() => {
        dispatch(invoicesActions.loadNewRegisterData([]))
        dispatch(invoicesActions.showRegisterData(false))
        dispatch(invoicesActions.createRegister(false))
    }, [dispatch])
    
    const printStateRegisterDataClick = () => {
        if (!stateInvoices.registerData){
            message.error('Нет данных для печати!')
            return;
        }
        printRegisterData(stateInvoices.registerData.items, stateInvoices.registerData.number, stateInvoices.registerData.date)
    }
    
    const sendNewRegisterClick = () => {
        try {
            if (stateInvoices.newRegisterData.length === 0){
                message.error('Список документов пуст!')
                return;
            }
            dispatch(invoicesActions.loadingCommon(true))
            let data: IRegisterAddBodyApi = {
                supplierId: currentSupplier.id,
                items: stateInvoices.newRegisterData.map((i: IRegisterItemsData) => ({invoiceId: i.invoiceId}))
            }

            saveRegisterPerformFetch({
                parameters: [],
                data: {
                    body: data,
                },
            })
        } catch (error: any) {
            dispatch(invoicesActions.loadingCommon(false))
            if (error && 'message' in error)
                message.error(
                    'Ошибка при создании реестра: ' + error.message,
                    4
                )
        }

    }

    useEffect(() => {
        const checkResult = checkFetchResponse(saveRegisterResponse)
        if (checkResult.loading) return
        if (checkResult.error) {
            dispatch(invoicesActions.loadingCommon(false))
            message.error('Ошибка при создании реестра:' + checkResult.message)
            return
        }
        if (checkResult.data === undefined) return
        let data = checkResult.data as IRegisterStatusDataApi            
        dispatch(invoicesActions.afterSendNewRegister({id: data.id, needPrintAfterSave: needPrintAfterSave}))
        dispatch(invoicesActions.loadingCommon(false))
    }, [dispatch, saveRegisterResponse])

    return (
        <Fragment>
            {stateInvoices.showRegisterData  && (
                <RegisterData 
                    createRegister={stateInvoices.createRegister}
                    loading={stateInvoices.loadingRegister}
                    data={data}
                    rowDelClick={rowDelClick}
                    cancelRegisterClick={cancelRegisterClick}
                    sendNewRegisterClick={sendNewRegisterClick}
                    printStateRegisterDataClick={printStateRegisterDataClick}
                    setNeedPrintAfterSave={setNeedPrintAfterSave}
                />
            )}
        </Fragment>
    )
}
