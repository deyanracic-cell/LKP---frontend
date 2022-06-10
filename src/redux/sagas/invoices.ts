import { call, put, select, takeLatest } from 'redux-saga/effects'
import api from 'modules/api'
import {
    IInvoice,
    IInvoiceApi,
    IRegisterData,
    IRegisterDataApi,
    IRegisterHeader,
    IRegisterItemsData,
    IStateInvoices,
} from 'types'
import { INVOICE_CHECK, INVOICE_INVOICE, INVOICE_REGISTER } from 'modules/endpoints'
import {
    invoicesActions,
    InvoicesActionsType,
    INVOICES_ACTIONS,
} from 'redux/actions/invoices'
import moment from 'moment'
import { USER_ACTIONS } from 'redux/actions/user'
import { IRootState } from 'redux/reducers/state'
import { printRegisterData } from 'modules/print/register'
import { openNotification } from 'modules/common'

const getInvoices = (state: IRootState): IStateInvoices => state.invoices

const getTableContent = (element: IInvoiceApi) => {
    return {
        key: element.id,
        id: element.id,
        number: element.number,
        date: moment(element.date, moment.ISO_8601).format('DD.MM.YYYY'),
        sum: element.sum,
        vatAmount: element.vatAmount,
        supplierInvoiceNumber: element.number,
        supplierInvoiceDate: moment(element.date, moment.ISO_8601).format(
            'DD.MM.YYYY'
        ),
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
        items: element.items,
    } as IInvoice
}

const getInvoiceData = (payload: any) => {
    return api.fetch(INVOICE_INVOICE, { id: payload })
}

function* GetInvoiceData(action: InvoicesActionsType) {
    try {
        yield put(invoicesActions.loadingInvoice(true))

        const { resultCode, messages, data } = yield call(
            getInvoiceData as any,
            action.payload
        )
        if (resultCode === 1) {
            openNotification(
                'error',
                'Ошибка при загрузке данных по товарной накладной',
                messages[0]
            )
            yield put(invoicesActions.loadingInvoice(false))
            return
        }
        yield put(invoicesActions.loadInvoiceData(getTableContent(data)))
        yield put(invoicesActions.loadingInvoice(false))
    } catch (error) {
        openNotification('error', 'Ошибка', `${error}`)
        yield put(invoicesActions.loadingInvoice(false))
    }
}

const getTableRegisterContent = (element: IRegisterDataApi) => {
    return {
        key: element.id,
        id: element.id,
        number: element.number,
        date: moment(element.date, moment.ISO_8601).format('DD.MM.YYYY'),
        status: element.status,
        completed: element.completed,
        numberDocuments: element.numberDocuments,
        errors: element.errors,
        dateStart: element.dateStart ? moment(element.dateStart, moment.ISO_8601).format('DD.MM.YYYY') : '',
        percentReady:
            Math.round((element.completed / element.numberDocuments) * 100) +
            '%',
        editable: element.editable,
        items: element.items,
    } as IRegisterData
}

const getTableRegistersHeaderContent = (element: IRegisterDataApi) => {
    return {
        key: element.id,
        id: element.id,
        number: element.number,
        date: moment(element.date, moment.ISO_8601).format('DD.MM.YYYY'),
        status: element.status,
        completed: element.completed,
        numberDocuments: element.numberDocuments,
        errors: element.errors,
        dateStart: element.dateStart ? moment(element.dateStart, moment.ISO_8601).format('DD.MM.YYYY') : '',
        percentReady:
            Math.round((element.completed / element.numberDocuments) * 100) +
            '%',
        editable: element.editable,
    } as IRegisterHeader
}

const getRegisterData = (payload: any) => {
    return api.fetch(INVOICE_REGISTER, { id: payload })
}

const checkInvoices = (registerId: string, arrInvoices: string) => {
    return api.fetch(INVOICE_CHECK, {registerId: registerId}, undefined, { invoicesId: arrInvoices })
}

function* GetRegisterData(action: InvoicesActionsType) {
    try {
        yield put(invoicesActions.loadingRegister(true))

        const { resultCode, messages, data } = yield call(
            getRegisterData as any,
            action.payload
        )
        if (resultCode === 1) {
            openNotification(
                'error',
                'Ошибка при загрузке документов реестра',
                messages[0]
            )
            yield put(invoicesActions.loadingRegister(false))
            return
        }
        let content = getTableRegisterContent(data)
        yield put(invoicesActions.loadRegisterData(content))
        yield put(invoicesActions.loadingRegister(false))
        yield put(invoicesActions.editRegister(content.editable))
        if (content.editable) {
            //если реестр можно редактировать, то загружаем в стейт для редактирования
            yield put(invoicesActions.loadNewRegisterData(content.items))
        }
    } catch (error) {
        openNotification('error', 'Ошибка', `${error}`)
        yield put(invoicesActions.loadingRegister(false))
    }
}

// function* SetInvoices(action: InvoicesActionsType) {
//     try {
//         // yield put(invoicesActions.loadInvoiceData(null))
//         // yield put(invoicesActions.setSelectedRowKeyInvoices([]))
//     } catch (error) {
//         openNotification('error', 'Ошибка', `${error}`)
//     }
// }

function* SetReload(action: InvoicesActionsType) {
    try {
        yield put(invoicesActions.reLoadInvoices(true))
        yield put(invoicesActions.reLoadRegisters(true))
        yield put(invoicesActions.loadNewRegisterData([]))
    } catch (error) {
        openNotification('error', 'Ошибка', `${error}`)
    }
}

function* AddNewRegisterData(action: InvoicesActionsType) {
    try {
        yield put(invoicesActions.loadingRegister(true))
        let newData = action.payload as IRegisterItemsData[]
        if (newData.length === 0) {
            yield put(invoicesActions.loadingRegister(false))
            openNotification(
                'error',
                'Ошибка',
                'Не выбраны приходные накладные для добавление в реестр'
            )
            return
        }
        let store: IStateInvoices = yield select(getInvoices)

        const { resultCode, messages, data } = yield call(
            checkInvoices as any,
            store.registerData?.id,
            newData.map((i: IRegisterItemsData)=> i.invoiceId).join(',')
        )
        if (resultCode === 1) {
            openNotification(
                'error',
                'Ошибка при добавлении документов в реестр',
                messages[0]
            )
            yield put(invoicesActions.loadingRegister(false))
            return
        }

        yield put(invoicesActions.addRegisterItem(newData))
        yield put(
            invoicesActions.setSelectedRowKeyRegisterItems(
                newData[newData.length - 1].invoiceId
            )
        )
        yield put(invoicesActions.setSelectedRowInvoiceRegisterItem([]))
        yield put(invoicesActions.setSelectedRowKeyInvoicesForRegisterData([]))
        yield put(invoicesActions.loadingRegister(false))
    } catch (error) {
        yield put(invoicesActions.loadingRegister(false))
        openNotification('error', 'Ошибка', `${error}`)
    }
}

function* DelNewRegisterData(action: InvoicesActionsType) {
    try {
        yield put(invoicesActions.loadingRegister(true))
        let newData = action.payload as IRegisterItemsData
        let store: IStateInvoices = yield select(getInvoices)
        let newState = store.newRegisterData
            .slice()
            .filter(
                (st: IRegisterItemsData) => st.invoiceId !== newData.invoiceId
            )
        yield put(invoicesActions.loadNewRegisterData(newState))
        yield put(invoicesActions.loadingRegister(false))
    } catch (error) {
        yield put(invoicesActions.loadingRegister(false))
        openNotification('error', 'Ошибка', `${error}`)
    }
}

function* AfterSendNewRegister(action: InvoicesActionsType) {
    try {
        yield put(invoicesActions.loadNewRegisterData([]))

        const { resultCode, messages, data } = yield call(
            getRegisterData as any,
            action.payload.id
        )
        if (resultCode === 1) {
            openNotification(
                'error',
                'Ошибка при загрузке документов реестра',
                messages[0]
            )
            yield put(invoicesActions.loadingRegister(false))
            return
        }
        let registerContent = getTableRegisterContent(data)
        let registerHeaderContent = getTableRegistersHeaderContent(data)
        yield put(invoicesActions.loadRegisterData(registerContent))

        yield put(invoicesActions.addRegisters(registerHeaderContent))
        yield put(invoicesActions.createRegister(false))
        yield put(
            invoicesActions.setSelectedRowKeyRegisters(
                registerHeaderContent.key
            )
        )
        if (action.payload.needPrintAfterSave) {
            printRegisterData(
                registerContent.items,
                registerHeaderContent.number,
                registerHeaderContent.date
            )
        }
        openNotification('success', 'Готово', 'Данные реестра сохранены!')
    } catch (error) {
        openNotification('error', 'Ошибка', `${error}`)
    }
}

function* AfterSendChgRegister(action: InvoicesActionsType) {
    try {
        const { resultCode, messages, data } = yield call(
            getRegisterData as any,
            action.payload
        )
        if (resultCode === 1) {
            openNotification(
                'error',
                'Ошибка при загрузке документов реестра',
                messages[0]
            )
            yield put(invoicesActions.loadingRegister(false))
            return
        }
        const registerContent = getTableRegisterContent(data)
        const registerHeaderContent = getTableRegistersHeaderContent(data)
        yield put(invoicesActions.loadRegisterData(registerContent))
        yield put(invoicesActions.editRegister(registerHeaderContent.editable))
        const store: IStateInvoices = yield select(getInvoices)
        const stateNewRegisters = store.registers.map((st: IRegisterHeader) => {
            return st.id === registerHeaderContent.id
                ? registerHeaderContent
                : st
        })

        yield put(invoicesActions.setRegisters(stateNewRegisters))
        openNotification('success', 'Готово', 'Данные реестра сохранены!')
    } catch (error) {
        openNotification('error', 'Ошибка', `${error}`)
    }
}

function* ShowRegisterData(action: InvoicesActionsType) {
    try {
        if (!action.payload) {
            yield put(invoicesActions.editRegister(false))
            yield put(invoicesActions.createRegister(false))
        }
    } catch (error) {
        openNotification('error', 'Ошибка', `${error}`)
    }
}

function* DelSelectedRowInvoice(action: InvoicesActionsType) {
    try {
        let newData = action.payload as IRegisterItemsData
        let store: IStateInvoices = yield select(getInvoices)
        let newState = store.selectedRowInvoicesForNewRegisterData
            .slice()
            .filter(
                (st: IRegisterItemsData) => st.invoiceId !== newData.invoiceId
            )
        yield put(invoicesActions.setSelectedRowInvoiceRegisterItem(newState))
    } catch (error) {
        openNotification('error', 'Ошибка', `${error}`)
    }
}

export default function* watchScheduleDelivery() {
    yield takeLatest(INVOICES_ACTIONS.GET_INVOICE_DATA, GetInvoiceData)
    yield takeLatest(INVOICES_ACTIONS.GET_REGISTER_DATA, GetRegisterData)
    // yield takeLatest(INVOICES_ACTIONS.SET_INVOICES, SetInvoices)
    yield takeLatest(USER_ACTIONS.SET_CURRENT_SUPPLIER, SetReload)
    yield takeLatest(INVOICES_ACTIONS.ADD_NEW_REGISTER_DATA, AddNewRegisterData)
    yield takeLatest(INVOICES_ACTIONS.DEL_NEW_REGISTER_DATA, DelNewRegisterData)
    yield takeLatest(
        INVOICES_ACTIONS.AFTER_SEND_NEW_REGISTER,
        AfterSendNewRegister
    )
    yield takeLatest(
        INVOICES_ACTIONS.AFTER_SEND_CHG_REGISTER,
        AfterSendChgRegister
    )
    yield takeLatest(INVOICES_ACTIONS.SHOW_REGISTER_DATA, ShowRegisterData)
    yield takeLatest(
        INVOICES_ACTIONS.DEL_SELECTED_ROW_INVOICE_REGISTER_ITEM,
        DelSelectedRowInvoice
    )
}
