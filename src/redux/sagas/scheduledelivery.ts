import { openNotification } from 'modules/common'
// import { SCHEDULE_POSSIBLE_OPTIONS } from 'modules/endpoints'
import { call, put, takeLatest } from 'redux-saga/effects'
import { scheduleDeliveryActions, ScheduleDeliveryActionsType, SCHEDULE_DELIVERY_ACTIONS } from 'redux/actions'
import api from 'modules/api'
// import { IPossibleOptions } from 'types'

function* SetReloadAllTables(action: ScheduleDeliveryActionsType) {
    const bool = action.payload as boolean
    yield put(scheduleDeliveryActions.setReloadConditions(bool))
    yield put(scheduleDeliveryActions.setReloadApplications(bool))
    yield put(scheduleDeliveryActions.setReloadCommon(bool))
}

// const getPossibleOptions = (supplierCode: string) => {
//     return api.fetch(SCHEDULE_POSSIBLE_OPTIONS, {supplierCode: supplierCode})
// }

// function* GetPossibleOptions(action: ScheduleDeliveryActionsType) {
//     try {
//         const { resultCode, messages, data } = yield call(
//             getPossibleOptions as any,
//             action.payload
//         )
//         if (resultCode === 1) {
//             openNotification(
//                 'error',
//                 'Ошибка при получении соответствий Товарная группа - Производитель - Температурный режим',
//                 messages[0]
//             )
//             return
//         }
//         yield put(scheduleDeliveryActions.setPossibleOptions(data as IPossibleOptions[]))
//     } catch (error) {
//         openNotification('error', 'Ошибка', `${error}`)
//     }
    
// }

export default function* watchCommon() {
    yield takeLatest(SCHEDULE_DELIVERY_ACTIONS.SET_RELOAD_ALL_TABLES, SetReloadAllTables)
    // yield takeLatest(SCHEDULE_DELIVERY_ACTIONS.GET_POSSIBLE_OPTIONS, GetPossibleOptions)
}
