import { IAvailableShops, ICommon, IValue } from 'types'
import { CommonActionsType, COMMON_ACTIONS } from 'redux/actions'

const initialState: ICommon = {
    shops: [] as IValue[],
    segments: [] as IValue[],
    availableShops: [] as IAvailableShops[],
    availableCities: [] as IValue[],
    availableFormats: [] as IValue[],
    filterShops: [] as IAvailableShops[],
    checkShops: [] as IAvailableShops[],
    availableProducers: [] as IValue[],
    availableWaresGroups: [] as IValue[],
    availableTempModes: [] as IValue[],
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
        case COMMON_ACTIONS.LOAD_AVAILABLE_SHOPS:
            return {
                ...state,
                availableShops: action.payload,
            }
        case COMMON_ACTIONS.LOAD_CITIES:
            return {
                ...state,
                availableCities: action.payload,
            }
        case COMMON_ACTIONS.LOAD_FORMATS:
            return {
                ...state,
                availableFormats: action.payload,
            }
        case COMMON_ACTIONS.LOAD_FILTER_SHOPS:
            return {
                ...state,
                filterShops: action.payload,
            }
        case COMMON_ACTIONS.LOAD_CHECK_SHOPS:
            return {
                ...state,
                checkShops: action.payload,
            }
        case COMMON_ACTIONS.LOAD_AVAILABLE_PRODUCERS:
            return {
                ...state,
                availableProducers: action.payload,
            }
        case COMMON_ACTIONS.LOAD_AVAILABLE_WARES_GROUPS:
            return {
                ...state,
                availableWaresGroups: action.payload,
            }
        case COMMON_ACTIONS.LOAD_AVAILABLE_TEMP_MODES:
            return {
                ...state,
                availableTempModes: action.payload,
            }
        default:
            return state
    }
}
