import { IUndersupply } from "types"
import {UndersupplyActionsType, UNDERSUPPLY_ACTIONS} from "redux/actions"

const initialState: IUndersupply = {
    currentSupplier: {id: '', value: ''},
    status: {id: '', value: ''},
    startDate: '',
    endDate: '',
    tableContent: [] as any,
    reasons: [] as any,
    loading: false
}

export type InitialStateType = typeof initialState;

export const undersupplyReducer = (state = initialState, action: UndersupplyActionsType): InitialStateType  => {
    switch (action.type) {
        case UNDERSUPPLY_ACTIONS.LOAD_TABLE_CONTENT:
            return {
                ...state,
                tableContent: action.payload
            }
        case UNDERSUPPLY_ACTIONS.LOAD_REASONS:
            return {
                ...state,
                reasons: action.payload
            }
        case UNDERSUPPLY_ACTIONS.SET_CURRENT_SUPPLIER:
            return {
                ...state,
                currentSupplier: action.payload
            }
        case UNDERSUPPLY_ACTIONS.SET_STATUS:
            return {
                ...state,
                status: action.payload
            }
        case UNDERSUPPLY_ACTIONS.LOADING:
            return {
                ...state,
                loading: action.payload
            }
        default:
            return state
    }
}