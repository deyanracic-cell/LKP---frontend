import { Register } from 'components/services/invoice/register'
import { IRegisterHeader, IRegisterHeaderApi } from 'types/invoice'
import React, { useEffect, Fragment, useCallback } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { IRootState } from 'redux/reducers/state'
import { INVOICE_REGISTERS } from 'modules/endpoints'
import { objToQueryString, useFetch } from 'hooks'
import { checkFetchResponse, openNotification } from 'modules/common'
import { invoicesActions } from 'redux/actions/invoices'
import scrollIntoView from 'scroll-into-view'
import moment from 'moment'

export const RegisterContainer: React.FC = () => {
    const dispatch = useDispatch()
    const currentSupplier = useSelector((state: IRootState) => state.user.currentSupplier)
    const stateInvoices = useSelector((state: IRootState) => state.invoices)
    
    const {
        response: registersResponse,
        performFetch: registersPerformFetch,
    } = useFetch(INVOICE_REGISTERS)    

    useEffect(() => {
        if (stateInvoices.reLoadRegisters) {
            refreshTableRegisters()
            dispatch(invoicesActions.reLoadRegisters(false))
        }
    }, [stateInvoices.reLoadRegisters])

    useEffect(() => {        
        let scrollElement, top
        scrollElement = document
            .getElementById('register-list')
            ?.querySelectorAll(
                "[data-row-key='" + stateInvoices.selectedRowRegistersKey + "']"
            )[0]
        top = 0.5
        //@ts-ignore
        scrollIntoView(scrollElement, {
            align: {
                top: top,
            },
        })
    }, [stateInvoices.selectedRowRegistersKey])

    const refreshTableRegisters = () => {
        if (currentSupplier.id !== '') {
            dispatch(invoicesActions.loadingRegisters(true))
            const queryString = objToQueryString({
                supplier_id: currentSupplier.id,
                date_from: stateInvoices.periodRegisters.startDate.moment.format("YYYY-MM-DD"),
                date_to: stateInvoices.periodRegisters.endDate.moment.format("YYYY-MM-DD")
            });
            registersPerformFetch({
                parameters: ['/?'+queryString]
            })
        }
    }

    const getRowData = (element:IRegisterHeaderApi) => {           
        return {
                key: element.id,
                id: element.id,
                number: element.number,
                date: moment(element.date, moment.ISO_8601).format('DD.MM.YYYY'),
                status: element.status,
                completed: element.completed,
                numberDocuments: element.numberDocuments,
                errors: element.errors,
                dateStart: element.dateStart,
                percentReady: Math.round(element.completed / element.numberDocuments * 100) + '%',
                editable: element.editable,
                // items: element.items
            } as IRegisterHeader
    }

    const getTableContent = (data:IRegisterHeaderApi[]) => {
        let tableContent: IRegisterHeader[] =[]
        data.forEach((element: IRegisterHeaderApi, index) => {   
            tableContent.push(getRowData(element))
        })
        return tableContent
    }


    useEffect(() => {
        const checkResult = checkFetchResponse(registersResponse)
        if (checkResult.loading) return
        if (checkResult.error) {
            dispatch(invoicesActions.loadingRegisters(false))
            openNotification('error', 'Ошибка', checkResult.message)
            return
        }
        if (checkResult.data === undefined) return
        dispatch(invoicesActions.setRegisters(getTableContent(checkResult.data as IRegisterHeaderApi[])))
        dispatch(invoicesActions.loadingRegisters(false))
    }, [registersResponse])
    
    const rowOnClick = useCallback((record: IRegisterHeader, rowIndex: number) => {
        dispatch(invoicesActions.setSelectedRowKeyRegisters(record.key)) 
        dispatch(invoicesActions.createRegister(false))  
        dispatch(invoicesActions.showInvoiceData(false))   
        dispatch(invoicesActions.showRegisterData(true))
        dispatch(invoicesActions.getRegisterData(record.id))
    }, [dispatch])
    
    const createRegister = useCallback(() => {
        dispatch(invoicesActions.showInvoiceData(false)) 
        dispatch(invoicesActions.loadNewRegisterData([]))
        dispatch(invoicesActions.createRegister(true))
        dispatch(invoicesActions.showRegisterData(true))
        // dispatch(invoicesActions.loadRegisterData(null))
    }, [dispatch])

    return (
            <Fragment>
                <Register 
                    registers={stateInvoices.registers} 
                    loading={stateInvoices.loadingRegisters} 
                    rowOnClick={rowOnClick}
                    selectedRowKey={stateInvoices.selectedRowRegistersKey}
                    createRegister={createRegister}
                />
            </Fragment>
    )
}
