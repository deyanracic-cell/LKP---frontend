import React, { Fragment, useCallback, useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { IRootState } from 'redux/reducers/state'
import { RegisterData } from 'components/services/invoice/registerData'
import { IRegisterAddBodyApi, IRegisterChgBodyApi, IRegisterItemsData, IRegisterStatusDataApi } from 'types'
import { invoicesActions } from 'redux/actions/invoices'
import { useFetch } from 'hooks'
import {  INVOICE_REGISTER_EDIT, INVOICE_REGISTER_SAVE } from 'modules/endpoints'
import { checkFetchResponse, openNotification } from 'modules/common'
import { printRegisterData } from 'modules/print/register'
import scrollIntoView from 'scroll-into-view'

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

    const {
        response: saveChgRegisterResponse,
        performFetch: saveChgRegisterPerformFetch,
    } = useFetch(INVOICE_REGISTER_EDIT)

    useEffect(() => {
        if(stateInvoices.createRegister || stateInvoices.editRegister){
            setData(stateInvoices.newRegisterData.length > 0 ? stateInvoices.newRegisterData : undefined)
        }
        else{
            setData(stateInvoices.registerData ? stateInvoices.registerData.items : undefined)
        }

    }, [stateInvoices.createRegister, stateInvoices.editRegister, stateInvoices.newRegisterData, stateInvoices.registerData])

   

    useEffect(() => {        
        const scrollElement = document
            .getElementById('register-data')
            ?.querySelectorAll(
                "[data-row-key='" + stateInvoices.selectedRowRegisterItemsKey + "']"
            )[0]
        //@ts-ignore
        scrollIntoView(scrollElement, {
            align: {
                top: 0.5,
            },
        })
    }, [data, stateInvoices.selectedRowRegisterItemsKey])
    
    const rowDelClick = useCallback((record: IRegisterItemsData) => {
        dispatch(invoicesActions.delNewRegisterData(record))
    }, [dispatch])
    
    const cancelRegisterClick = useCallback(() => {
        dispatch(invoicesActions.loadNewRegisterData([]))
        dispatch(invoicesActions.showRegisterData(false))
        dispatch(invoicesActions.createRegister(false))
    }, [dispatch])
    
    const cancelChgRegisterClick = useCallback(() => {
        dispatch(invoicesActions.getRegisterData(stateInvoices.registerData?.id))
    }, [dispatch, stateInvoices.registerData?.id])
    
    const closeRegisterData = useCallback(() => {
        dispatch(invoicesActions.showInvoiceData(true))
        dispatch(invoicesActions.showRegisterData(false))
    }, [dispatch])
    
    
    const printStateRegisterDataClick = () => {
        if (!stateInvoices.registerData){
            openNotification('error', 'Ошибка','Нет данных для печати!')
            return;
        }
        printRegisterData(stateInvoices.registerData.items, stateInvoices.registerData.number, stateInvoices.registerData.date)
    }
    
    const sendNewRegisterClick = () => {
        try {
            if (stateInvoices.newRegisterData.length === 0){
                openNotification('error', 'Ошибка','Список документов пуст!')
                return;
            }
            dispatch(invoicesActions.loadingCommon(true))
            const data: IRegisterAddBodyApi = {
                supplierId: currentSupplier.id,
                items: stateInvoices.newRegisterData.map((i: IRegisterItemsData) => ({invoiceId: i.invoiceId}))
            }

            saveRegisterPerformFetch({
                parameters: {},
                data: data,
            })
        } catch (error: any) {
            dispatch(invoicesActions.loadingCommon(false))
            if (error && 'message' in error)
                openNotification('error', 'Ошибка при создании реестра',error.message)
        }

    }

    useEffect(() => {
        const checkResult = checkFetchResponse(saveRegisterResponse)
        if (checkResult.loading) return
        if (checkResult.error) {
            dispatch(invoicesActions.loadingCommon(false))
            openNotification('error', 'Ошибка при создании реестра',checkResult.message)
            return
        }
        if (checkResult.data === undefined) return
        const data = checkResult.data as IRegisterStatusDataApi            
        dispatch(invoicesActions.afterSendNewRegister({id: data.id, needPrintAfterSave: needPrintAfterSave}))
        dispatch(invoicesActions.loadingCommon(false))
        dispatch(invoicesActions.reLoadInvoices(true))
    }, [dispatch, saveRegisterResponse])
    
    const sendChgRegisterClick = () => {
        try {
            if (stateInvoices.newRegisterData.length === 0){
                openNotification('error', 'Ошибка', 'Список документов пуст!')
                return;
            }
            dispatch(invoicesActions.loadingCommon(true))
            const data: IRegisterChgBodyApi = {
                items: stateInvoices.newRegisterData.map((i: IRegisterItemsData) => ({invoiceId: i.invoiceId}))
            }

            saveChgRegisterPerformFetch({
                //@ts-ignore
                parameters: {id: stateInvoices.registerData?.id},
                data: data,
            })
        } catch (error: any) {
            dispatch(invoicesActions.loadingCommon(false))
            if (error && 'message' in error)
                openNotification('error', 'Ошибка при редактировании реестра',error.message)
        }

    }

    useEffect(() => {
        const checkResult = checkFetchResponse(saveChgRegisterResponse)
        if (checkResult.loading) return
        if (checkResult.error) {
            dispatch(invoicesActions.loadingCommon(false))
            openNotification('error', 'Ошибка при редактировании реестра',checkResult.message)
            return
        }
        if (checkResult.data === undefined) return
        const data = checkResult.data as IRegisterStatusDataApi            
        dispatch(invoicesActions.afterSendChgRegister(data.id))
        dispatch(invoicesActions.loadingCommon(false))
        dispatch(invoicesActions.reLoadInvoices(true))
    }, [dispatch, saveChgRegisterResponse])

        
    const showInvoiceInfo = useCallback((record: IRegisterItemsData) => {
        dispatch(invoicesActions.getInvoiceData(record.invoiceId))
        dispatch(invoicesActions.showModalInvoiceData(true))
    }, [dispatch])    

    return (
        <Fragment>
            {stateInvoices.showRegisterData  && (
                <RegisterData 
                    createRegister={stateInvoices.createRegister}
                    editRegister={stateInvoices.editRegister}
                    loading={stateInvoices.loadingRegister}
                    data={data}
                    rowDelClick={rowDelClick}
                    cancelRegisterClick={cancelRegisterClick}
                    sendNewRegisterClick={sendNewRegisterClick}
                    printStateRegisterDataClick={printStateRegisterDataClick}
                    setNeedPrintAfterSave={setNeedPrintAfterSave}
                    cancelChgRegisterClick={cancelChgRegisterClick}
                    sendChgRegisterClick={sendChgRegisterClick}
                    closeRegisterData={closeRegisterData}
                    showInvoiceInfo={showInvoiceInfo}
                />
            )}
        </Fragment>
    )
}
