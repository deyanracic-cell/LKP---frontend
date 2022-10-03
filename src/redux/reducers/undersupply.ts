import {
    IUndersupply,
    StatusType,
    DateType,
} from 'types'

import { UndersupplyActionsType, UNDERSUPPLY_ACTIONS } from 'redux/actions'

const initialState: IUndersupply = {
    status: {
        id: "undersupply",
        value: "Недопоставка"} as StatusType,
    period: {
        startDate: {
            moment: undefined,
            dateString: '01.01.0001',
        } as DateType,
        endDate: {
            moment: undefined,
            dateString: '01.01.0001',
        } as DateType,
    },
    loading: false,
}

export type InitialStateType = typeof initialState

export const undersupplyReducer = (
    state = initialState,
    action: UndersupplyActionsType
): InitialStateType => {
    switch (action.type) {
        case UNDERSUPPLY_ACTIONS.SET_STATUS:
            return {
                ...state,
                status: action.payload,
            }
        case UNDERSUPPLY_ACTIONS.SET_PERIOD:
            return {
                ...state,
                period: action.payload,
            }
        case UNDERSUPPLY_ACTIONS.LOADING:
            return {
                ...state,
                loading: action.payload,
            }
        default:
            return state
    }
}
