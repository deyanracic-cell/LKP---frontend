import { ICommon, SegmentType, ShopType } from 'types'
import { CommonActionsType, COMMON_ACTIONS } from 'redux/actions'

const initialState: ICommon = {
    shops: [] as ShopType[],
    segments: [] as SegmentType[],
}

export type InitialStateType = typeof initialState

export const commonReducer = (
    state = initialState,
    action: CommonActionsType
): InitialStateType => {
    switch (action.type) {
        case COMMON_ACTIONS.LOAD_SHOPS:
            return {
                ...state,
                shops: action.payload,
            }
        case COMMON_ACTIONS.LOAD_SEGMENTS:
            return {
                ...state,
                segments: action.payload,
            }
        default:
            return state
    }
}
