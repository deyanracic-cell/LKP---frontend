import { Register } from 'components/services/invoice/register'
import { IRegister, IRegisterApi } from 'types/invoice'
import React, { useState, useEffect, Fragment, useCallback } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { IRootState } from 'redux/reducers/state'
import './styles.css'
import { INVOICE_REGISTERS } from 'modules/endpoints'
import { objToQueryString, useFetch } from 'hooks'
import { checkFetchResponse, openNotification } from 'modules/common'
import { invoicesActions } from 'redux/actions/invoices'
import moment from 'moment'

export const RegisterContainer: React.FC = () => {
    const dispatch = useDispatch()
    const currentSupplier = useSelector((state: IRootState) => state.user.currentSupplier)
    const stateInvoices = useSelector((state: IRootState) => state.invoices)
    
    const [selectedRowKey, setSelectedRowKey] = useState('None')

    const {
        response: registersResponse,
        performFetch: registersPerformFetch,
    } = useFetch(INVOICE_REGISTERS)

    // useEffect(() => {
    //     refreshTableRegisters()
    // }, [currentSupplier.id, stateInvoices.period])
    

    useEffect(() => {
        if (stateInvoices.reLoadRegisters) {
            refreshTableRegisters()
            dispatch(invoicesActions.reLoadRegisters(false))
        }
    }, [stateInvoices.reLoadRegisters])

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

    const getRowData = (element:IRegisterApi) => {           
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
                items: element.items
            } as IRegister
    }

    const getTableContent = (data:IRegisterApi[]) => {
        let tableContent: IRegister[] =[]
        data.forEach((element: IRegisterApi, index) => {   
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
        dispatch(invoicesActions.setRegisters(getTableContent(checkResult.data as IRegisterApi[])))
        dispatch(invoicesActions.loadingRegisters(false))
    }, [registersResponse])
    
    const rowOnClick = useCallback((record: IRegister, rowIndex: number) => {
        setSelectedRowKey(record.key)     
        dispatch(invoicesActions.showInvoiceData(false))   
        dispatch(invoicesActions.showRegisterData(true))
        dispatch(invoicesActions.getRegisterData(record.id))
    }, [dispatch])
    
    const createRegister = useCallback(() => {
        dispatch(invoicesActions.showInvoiceData(false)) 
        dispatch(invoicesActions.showRegisterData(true))
        dispatch(invoicesActions.loadRegisterData(null))
        // setSelectedRowKey(record.key)     
        // dispatch(invoicesActions.showInvoiceData(false))   
        // dispatch(invoicesActions.showRegisterData(true))
        // dispatch(invoicesActions.getRegisterData(record.id))
    }, [dispatch])

    return (
            <Fragment>
                <Register 
                    registers={stateInvoices.registers} 
                    loading={stateInvoices.loadingRegisters} 
                    rowOnClick={rowOnClick}
                    selectedRowKey={selectedRowKey}
                    createRegister={createRegister}
                />
            </Fragment>
    )
}
