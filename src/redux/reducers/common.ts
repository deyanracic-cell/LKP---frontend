import { ICommon, ShopsType } from "types"
import { CommonActionsType, COMMON_ACTIONS } from "redux/actions"

const initialState: ICommon = {
    shops: [] as ShopsType[]
}

export type InitialStateType = typeof initialState;

export const commonReducer = (state = initialState, action: CommonActionsType): InitialStateType  => {
    switch (action.type) {
        case COMMON_ACTIONS.LOAD_SHOPS:
            return {
                ...state,
                // @ts-ignore
                shops: action.payload
            }
        default:
            return state
    }
}