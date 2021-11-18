import { call, put, takeLatest} from 'redux-saga/effects'
import { scheduleDeliveryActions, SCHEDULE_DELIVERY_ACTIONS, ScheduleDeliveryActionsType } from 'redux/actions'
import api from 'modules/api'
import {ISupplier, PeriodType, 
    AvailableShops
} from 'types'
import { AVAILABLE_SHOPS } from 'modules/endpoints'

const getAvailable = (payload: ISupplier) => {
    return api.fetch(AVAILABLE_SHOPS, [payload.id])
}

function* PeriodWorker(action: ScheduleDeliveryActionsType) {
    try {
        yield put(scheduleDeliveryActions.setPeriod(action.payload as PeriodType))
    } catch (error) {
        alert(`Error: ${error}`)
    }
}


const getAvailableShopsContent = (data: AvailableShops[]) => {
    let tableContent: AvailableShops[] = []
    data.forEach((element: AvailableShops) => {
        tableContent.push(element)
    })
    return tableContent
}


function* GetAvailableShops(action: ScheduleDeliveryActionsType) {
    try {    
        const { data } = yield call(getAvailable as any, action.payload)
        yield put(scheduleDeliveryActions.loadAvailableShops((data)))
    } catch (error) {
        alert(`Error: ${error}`)
    }
}

export default function* watchScheduleDelivery() {
    yield takeLatest(SCHEDULE_DELIVERY_ACTIONS.CHANGE_PERIOD, PeriodWorker)
    yield takeLatest(SCHEDULE_DELIVERY_ACTIONS.AVAILABLE_SHOPS, GetAvailableShops)
}
