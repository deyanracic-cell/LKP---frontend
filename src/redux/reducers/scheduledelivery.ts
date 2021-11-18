import {
    IScheduleDelivery,
    DateType,AvailableShops
} from 'types'

import { ScheduleDeliveryActionsType, SCHEDULE_DELIVERY_ACTIONS } from 'redux/actions'

const initialState: IScheduleDelivery = {
    period: {
        startDate: {
            moment: undefined,
            dateString: '01.01.2021',
        } as DateType,
        endDate: {
            moment: undefined,
            dateString: '01.01.2021',
        } as DateType,
    },
    availableShops: [] as AvailableShops[],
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
        default:
            return state
    }
}
