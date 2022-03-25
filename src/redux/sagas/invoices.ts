import { call, put, takeLatest} from 'redux-saga/effects'
import api from 'modules/api'
import {IInvoice, IInvoiceApi, IRegister, IRegisterApi} from 'types'
import { message } from 'antd'
import { INVOICE_INVOICE, INVOICE_REGISTER } from 'modules/endpoints'
import { invoicesActions, InvoicesActionsType, INVOICES_ACTIONS } from 'redux/actions/invoices'
import moment from 'moment'
import { USER_ACTIONS } from 'redux/actions/user'


const getTableContent = (element:IInvoiceApi) => {
    return {
        key: element.id,
        id: element.id,
        number: element.number,
        date: moment(element.date, moment.ISO_8601).format('DD.MM.YYYY'),
        sum: element.sum,
        vatAmount: element.vatAmount,
        supplierInvoiceNumber: element.number,
        supplierInvoiceDate: moment(element.date, moment.ISO_8601).format('DD.MM.YYYY'),
        supplierInvoiceSum: element.supplierInvoiceSum,
        supplierInvoiceVatAmount: element.supplierInvoiceVatAmount,
        firm: element.firm,
        city: element.city,
        store: element.store,
        storeFormat: element.storeFormat,
        storage: element.storage,
        errors: element.errors,
        status: element.status,
        paymentOrders: element.paymentOrders,
        items: element.items} as IInvoice
}

const getInvoiceData = (payload: any) => {
    return api.fetch(INVOICE_INVOICE, [payload])
}

function* GetInvoiceData(action: InvoicesActionsType) {
    try {
        yield put(invoicesActions.loadingInvoice(true))
            
        const { resultCode, messages, data } = yield call(getInvoiceData as any, action.payload)        
        if (resultCode === 1) {
            message.error('Ошибка при загрузке данных по товарной накладной: ' + messages[0], 4)
            yield put(invoicesActions.loadingInvoice(false))
            return
        }
        yield put(invoicesActions.loadInvoiceData(getTableContent(data)))
        yield put(invoicesActions.loadingInvoice(false))
    } catch (error) {
        message.error(`Ошибка: ${error}`)
        yield put(invoicesActions.loadingInvoice(false))
    }
}


const getTableRegisterContent = (element:IRegisterApi) => {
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

const getRegisterData = (payload: any) => {
    return api.fetch(INVOICE_REGISTER, [payload])
}

function* GetRegisterData(action: InvoicesActionsType) {
    try {
        yield put(invoicesActions.loadingRegister(true))
            
        const { resultCode, messages, data } = yield call(getRegisterData as any, action.payload)        
        if (resultCode === 1) {
            message.error('Ошибка при загрузке документов реестра: ' + messages[0], 4)
            yield put(invoicesActions.loadingRegister(false))
            return
        }
        yield put(invoicesActions.loadRegisterData(getTableRegisterContent(data)))
        yield put(invoicesActions.loadingRegister(false))
    } catch (error) {
        message.error(`Ошибка: ${error}`)
        yield put(invoicesActions.loadingRegister(false))
    }
}

function* SetInvoices(action: InvoicesActionsType) {
    try {
        yield put(invoicesActions.loadInvoiceData(null))
    } catch (error) {
        message.error(`Ошибка: ${error}`)
    }
}

function* SetReload(action: InvoicesActionsType) {
    try {
        yield put(invoicesActions.reLoadInvoices(true))
        yield put(invoicesActions.reLoadRegisters(true))
        yield put(invoicesActions.loadNewRegisterData([]))
    } catch (error) {
        message.error(`Ошибка: ${error}`)
    }
}

export default function* watchScheduleDelivery() {
    yield takeLatest(INVOICES_ACTIONS.GET_INVOICE_DATA, GetInvoiceData)
    yield takeLatest(INVOICES_ACTIONS.GET_REGISTER_DATA, GetRegisterData)
    yield takeLatest(INVOICES_ACTIONS.SET_INVOICES, SetInvoices)
    yield takeLatest(USER_ACTIONS.SET_CURRENT_SUPPLIER, SetReload)
}
