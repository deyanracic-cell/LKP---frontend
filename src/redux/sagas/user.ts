/* eslint-disable */

import api from "modules/api"
import { SET_CURRENT_SUPPLIER } from "modules/endpoints"
import { call, put, takeLatest } from "redux-saga/effects"
import { commonActions, USER_ACTIONS } from "redux/actions"
import {
    SetUserActionType,
    ISupplier,
    SetUserCurrentSupplierActionType,
    IUser,
} from "types"

function* SetCurrentSupplier(action: SetUserCurrentSupplierActionType) {
    yield put(commonActions.getAvailableStores(action.payload as ISupplier))
    yield put(commonActions.getAvailableProducers(action.payload as ISupplier))
    yield put(
        commonActions.getAvailableWaresGroups(action.payload as ISupplier)
    )
    yield put(commonActions.getAvailableTempModes(action.payload as ISupplier))
}

function* SetUser(action: SetUserActionType) {
    let user = action.payload as IUser
    yield put(commonActions.getInstructions())
    if (user.currentSupplier && user.currentSupplier?.id !== "") {
        yield put(commonActions.getAvailableStores(user.currentSupplier))
        yield put(commonActions.getAvailableProducers(user.currentSupplier))
        yield put(commonActions.getAvailableWaresGroups(user.currentSupplier))
        yield put(commonActions.getAvailableTempModes(user.currentSupplier))
    }
}

const currentSupplierData = (payload: ISupplier) => {
    return {
        ...payload,
    }
}

const setCurrentUser = (payload: ISupplier) => {
    return api.fetch(SET_CURRENT_SUPPLIER, {}, currentSupplierData(payload))
}

function* setCurrentUserWorker(action: SetUserCurrentSupplierActionType) {
    try {
        const { resultCode, messages } = yield call(
            setCurrentUser as any,
            action.payload
        )
    } catch (error) {}
}

export default function* watchCommon() {
    yield takeLatest(USER_ACTIONS.SET_CURRENT_SUPPLIER, SetCurrentSupplier)
    yield takeLatest(USER_ACTIONS.SET_USER, SetUser)
    yield takeLatest(USER_ACTIONS.SET_CURRENT_SUPPLIER, setCurrentUserWorker)
}
