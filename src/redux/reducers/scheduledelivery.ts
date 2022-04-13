import {
    IScheduleDelivery,
    PeriodsSchedule, mapPeriodsSchedule
} from 'types'

import { ScheduleDeliveryActionsType, SCHEDULE_DELIVERY_ACTIONS } from 'redux/actions'


const initialState: IScheduleDelivery = {
    period: mapPeriodsSchedule().get(PeriodsSchedule.week),
    loading: false,
    newModalValue: null,
    initialModalValue: null,
}

export type InitialStateType = typeof initialState

export const scheduleReducer = (
    state = initialState,
    action: ScheduleDeliveryActionsType
): InitialStateType => {
    switch (action.type) {
        case SCHEDULE_DELIVERY_ACTIONS.SET_PERIOD:
            return {
                ...state,
                period: action.payload,
            }
        case SCHEDULE_DELIVERY_ACTIONS.LOADING:
            return {
                ...state,
                loading: action.payload,
            }
        case SCHEDULE_DELIVERY_ACTIONS.SET_INITIAL_MODAL_VALUE:
            return {
                ...state,
                initialModalValue: action.payload,
            }
        case SCHEDULE_DELIVERY_ACTIONS.SET_NEW_MODAL_VALUE:
            return {
                ...state,
                newModalValue: action.payload,
            }
        default:
            return state
    }
}
