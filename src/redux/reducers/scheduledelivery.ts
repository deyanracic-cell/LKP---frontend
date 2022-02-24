import {
    IScheduleDelivery,
    AvailableShops, ICity, IFormat,
    PeriodsSchedule, mapPeriodsSchedule, IScheduleDeliveryWaresGroup, IScheduleDeliveryProducer, IScheduleDeliveryTempMode
} from 'types'

import { ScheduleDeliveryActionsType, SCHEDULE_DELIVERY_ACTIONS } from 'redux/actions'


const initialState: IScheduleDelivery = {
    period: mapPeriodsSchedule().get(PeriodsSchedule.week),
    availableShops: [] as AvailableShops[],
    availableCities: [] as ICity[],
    availableFormats: [] as IFormat[],
    filterShops: [] as AvailableShops[],
    checkShops: [] as AvailableShops[],
    availableProducers: [] as IScheduleDeliveryProducer[],
    availableWaresGroups: [] as IScheduleDeliveryWaresGroup[],
    availableTempModes: [] as IScheduleDeliveryTempMode[],
    loading: false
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
        case SCHEDULE_DELIVERY_ACTIONS.LOAD_AVAILABLE_SHOPS:
            return {
                ...state,
                availableShops: action.payload,
            }
        case SCHEDULE_DELIVERY_ACTIONS.LOAD_CITIES:
            return {
                ...state,
                availableCities: action.payload,
            }
        case SCHEDULE_DELIVERY_ACTIONS.LOAD_FORMATS:
            return {
                ...state,
                availableFormats: action.payload,
            }
        case SCHEDULE_DELIVERY_ACTIONS.LOAD_FILTER_SHOPS:
            return {
                ...state,
                filterShops: action.payload,
            }
        case SCHEDULE_DELIVERY_ACTIONS.LOAD_CHECK_SHOPS:
            return {
                ...state,
                checkShops: action.payload,
            }
        case SCHEDULE_DELIVERY_ACTIONS.LOAD_AVAILABLE_PRODUCERS:
            return {
                ...state,
                availableProducers: action.payload,
            }
        case SCHEDULE_DELIVERY_ACTIONS.LOAD_AVAILABLE_WARES_GROUPS:
            return {
                ...state,
                availableWaresGroups: action.payload,
            }
        case SCHEDULE_DELIVERY_ACTIONS.LOAD_AVAILABLE_TEMP_MODES:
            return {
                ...state,
                availableTempModes: action.payload,
            }
        case SCHEDULE_DELIVERY_ACTIONS.LOADING:
            return {
                ...state,
                loading: action.payload,
            }
        default:
            return state
    }
}
