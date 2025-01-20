import { put, takeLatest } from "redux-saga/effects"
import {
    scheduleDeliveryActions,
    ScheduleDeliveryActionsType,
    SCHEDULE_DELIVERY_ACTIONS,
} from "redux/actions"

function* SetReloadAllTables(action: ScheduleDeliveryActionsType) {
    const bool = action.payload as boolean
    yield put(scheduleDeliveryActions.setReloadConditions(bool))
    yield put(scheduleDeliveryActions.setReloadApplications(bool))
    yield put(scheduleDeliveryActions.setReloadCommon(bool))
}

export default function* watchScheduleDelivery() {
    yield takeLatest(
        SCHEDULE_DELIVERY_ACTIONS.SET_RELOAD_ALL_TABLES,
        SetReloadAllTables
    )
}
