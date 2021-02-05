import { IUndersupply } from "types"
import { UndersupplyActionsType, UNDERSUPPLY_ACTIONS } from "redux/actions"

const initialState: IUndersupply = {
    tableContent: null as any
}

export type InitialStateType = typeof initialState;

export const undersupplyReducer = (state = initialState, action: UndersupplyActionsType): InitialStateType  => {
    switch (action.type) {
        case UNDERSUPPLY_ACTIONS.LOAD_TABLE_CONTENT:
            return {
                ...state,
                ...action.payload
            }
        default:
            return state
    }
}