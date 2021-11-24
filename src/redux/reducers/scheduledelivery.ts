import {
    IScheduleDelivery,
    DateType,AvailableShops, ICity, IFormat
} from 'types'

import { ScheduleDeliveryActionsType, SCHEDULE_DELIVERY_ACTIONS } from 'redux/actions'
import moment from 'moment'

const initialState: IScheduleDelivery = {
    period: {
        startDate: {
            moment: moment().add(-21, 'days'),
            dateString: moment().add(-21, 'days').format('DD-MM-YYYY'),
        } as DateType,
        endDate: {
            moment: moment().add(-10, 'days'),
            dateString: moment().add(-10, 'days').format('DD-MM-YYYY'),
        } as DateType,
    },
    availableShops: [] as AvailableShops[],
    availableCities: [] as ICity[],
    availableFormats: [] as IFormat[],
    filterShops: [] as AvailableShops[],
    checkShops: [] as AvailableShops[]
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
        default:
            return state
    }
}
