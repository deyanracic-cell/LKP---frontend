import {
    CurrentSupplierType,
    IUndersupply,
    ReasonsType,
    StatusType,
    DateType,
    UndersupplyTableContentType,
} from 'types'
import moment from 'moment'
import { UndersupplyActionsType, UNDERSUPPLY_ACTIONS } from 'redux/actions'

const initialState: IUndersupply = {
    currentSupplier: { id: '', value: '' } as CurrentSupplierType,
    status: { id: '', value: '' } as StatusType,
    startDate: {
        moment: undefined,
        dateString: '01.01.0001',
    } as DateType,
    endDate: {
        moment: undefined,
        dateString: '01.01.0001',
    } as DateType,
    tableContent: [] as UndersupplyTableContentType[],
    reasons: [] as ReasonsType,
    loading: false,
}

export type InitialStateType = typeof initialState

export const undersupplyReducer = (
    state = initialState,
    action: UndersupplyActionsType
): InitialStateType => {
    switch (action.type) {
        case UNDERSUPPLY_ACTIONS.LOAD_TABLE_CONTENT:
            return {
                ...state,
                tableContent: action.payload,
            }
        case UNDERSUPPLY_ACTIONS.LOAD_REASONS:
            return {
                ...state,
                reasons: action.payload,
            }
        case UNDERSUPPLY_ACTIONS.SET_CURRENT_SUPPLIER:
            return {
                ...state,
                currentSupplier: action.payload,
            }
        case UNDERSUPPLY_ACTIONS.SET_STATUS:
            return {
                ...state,
                status: action.payload,
            }
        case UNDERSUPPLY_ACTIONS.SET_PERIOD:
            return {
                ...state,
                startDate: action.payload.startDate,
                endDate: action.payload.endDate,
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
