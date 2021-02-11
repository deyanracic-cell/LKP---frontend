import { ICommon } from "types"
import { CommonActionsType, COMMON_ACTIONS } from "redux/actions"

const initialState: ICommon = {
    suppliers: [] as any,
    currentSupplier: {id: '', value: ''},
    shops: [] as any
}

export type InitialStateType = typeof initialState;

export const commonReducer = (state = initialState, action: CommonActionsType): InitialStateType  => {
    console.log('!!!!!!!')
    console.log(action.type)
    console.log('!!!!!!!')
    switch (action.type) {
        case COMMON_ACTIONS.LOAD_SUPPLIERS:
            return {
                ...state,
                suppliers: action.payload
            }
        case COMMON_ACTIONS.SET_CURRENT_SUPPLIER:
            console.log(44444)
            console.log(action.payload)
            console.log(55555)
            return {
                ...state,
                currentSupplier: action.payload
            }
        case COMMON_ACTIONS.LOAD_SHOPS:
            return {
                ...state,
                shops: action.payload
            }
        default:
            return state
    }
}