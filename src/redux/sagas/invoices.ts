/* eslint-disable */

import { put, takeLatest } from "redux-saga/effects"
import {
    invoicesActions,
    InvoicesActionsType,
    INVOICES_ACTIONS,
} from "redux/actions/invoices"
import { USER_ACTIONS } from "redux/actions/user"
import { openNotification } from "modules/common"

function* SetReload(action: InvoicesActionsType) {
    try {
        yield put(invoicesActions.reLoadInvoices(true))
        yield put(invoicesActions.reLoadRegisters(true))
        yield put(invoicesActions.loadNewRegisterData([]))
    } catch (error) {
        openNotification("error", "Ошибка", `${error}`)
    }
}

function* ShowRegisterData(action: InvoicesActionsType) {
    try {
        if (!action.payload) {
            yield put(invoicesActions.editRegister(false))
            yield put(invoicesActions.createRegister(false))
        }
    } catch (error) {
        openNotification("error", "Ошибка", `${error}`)
    }
}

export default function* watchInvoices() {
    yield takeLatest(USER_ACTIONS.SET_CURRENT_SUPPLIER, SetReload)
    yield takeLatest(INVOICES_ACTIONS.SHOW_REGISTER_DATA, ShowRegisterData)
}
