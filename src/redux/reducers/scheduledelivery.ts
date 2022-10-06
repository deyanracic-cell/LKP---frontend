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
    reloadConditions: false,
    reloadCommon: false,
    reloadApplications: false,
    // possibleOptions: [], 
    sdApplicationIdUpdateTbl: ''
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
        case SCHEDULE_DELIVERY_ACTIONS.SET_RELOAD_TABLE_COMMON:
            return {
                ...state,
                reloadCommon: action.payload,
            }
        case SCHEDULE_DELIVERY_ACTIONS.SET_RELOAD_TABLE_CONDITIONS:
            return {
                ...state,
                reloadConditions: action.payload,
            }
        case SCHEDULE_DELIVERY_ACTIONS.SET_RELOAD_TABLE_APPLICATIONS:
            return {
                ...state,
                reloadApplications: action.payload,
            }
        // case SCHEDULE_DELIVERY_ACTIONS.SET_POSSIBLE_OPTIONS:
        //     return {
        //         ...state,
        //         possibleOptions: action.payload,
        //     }
        case SCHEDULE_DELIVERY_ACTIONS.SET_APPLICATION_ID_UPDATE:
            return {
                ...state,
                sdApplicationIdUpdateTbl: action.payload,
            }
        default:
            return state
    }
}
