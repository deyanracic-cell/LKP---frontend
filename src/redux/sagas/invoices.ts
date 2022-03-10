import { call, put, takeLatest} from 'redux-saga/effects'
import api from 'modules/api'
import {IInvoice, IInvoiceApi, IRegister, IRegisterApi} from 'types'
import { message } from 'antd'
import { INVOICE_INVOICE, INVOICE_REGISTER } from 'modules/endpoints'
import { invoicesActions, InvoicesActionsType, INVOICES_ACTIONS } from 'redux/actions/invoices'
import moment from 'moment'


const getTableContent = (element:IInvoiceApi) => {
    return Object.assign(element, {
            key: element.id,
            date: moment(element.date, moment.ISO_8601).format('DD.MM.YYYY'),
            supplierInvoiceDate: moment(element.date, moment.ISO_8601).format('DD.MM.YYYY')
        }) as IInvoice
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
    return Object.assign(element, {
            key: element.id,
            date: moment(element.date, moment.ISO_8601).format('DD.MM.YYYY HH:mm:ss'),
        }) as IRegister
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

export default function* watchScheduleDelivery() {
    yield takeLatest(INVOICES_ACTIONS.GET_INVOICE_DATA, GetInvoiceData)
    yield takeLatest(INVOICES_ACTIONS.GET_REGISTER_DATA, GetRegisterData)
}
