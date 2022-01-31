import { put, takeLatest } from 'redux-saga/effects'
import { scheduleDeliveryActions, USER_ACTIONS } from 'redux/actions'
import { SetUserActionType, ISupplier, SetUserCurrentSupplierActionType, IUser } from 'types'


function* SetCurrentSupplier(action: SetUserCurrentSupplierActionType) {
    yield put(scheduleDeliveryActions.getAvailableShops(action.payload as ISupplier))
    yield put(scheduleDeliveryActions.getAvailableProducers(action.payload as ISupplier))
    yield put(scheduleDeliveryActions.getAvailableWaresGroups(action.payload as ISupplier))
    yield put(scheduleDeliveryActions.getAvailableTempModes(action.payload as ISupplier))
}

function* SetUser(action: SetUserActionType) {
    let user = action.payload as IUser
    if (user.currentSupplier.id !== ''){
        yield put(scheduleDeliveryActions.getAvailableShops(user.currentSupplier))
        yield put(scheduleDeliveryActions.getAvailableProducers(user.currentSupplier))
        yield put(scheduleDeliveryActions.getAvailableWaresGroups(user.currentSupplier))
        yield put(scheduleDeliveryActions.getAvailableTempModes(user.currentSupplier))
    }
}

export default function* watchCommon() {
    yield takeLatest(USER_ACTIONS.SET_CURRENT_SUPPLIER, SetCurrentSupplier)
    yield takeLatest(USER_ACTIONS.SET_USER, SetUser)
}
