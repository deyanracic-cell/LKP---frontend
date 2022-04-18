import { InferActionsTypes } from 'redux/store'
import { IAvailableShops, ISupplier, IValue } from 'types'

export enum COMMON_ACTIONS {
    GET_SHOPS = 'LKP/COMMON/GET_SHOPS',
    LOAD_SHOPS = 'LKP/COMMON/LOAD_SHOPS',
    GET_SEGMENTS = 'LKP/COMMON/GET_SEGMENTS',
    LOAD_SEGMENTS = 'LKP/COMMON/LOAD_SEGMENTS',
    AVAILABLE_SHOPS = 'LKP/COMMON/AVAILABLE_SHOPS',
    LOAD_AVAILABLE_SHOPS = 'LKP/COMMON/LOAD_AVAILABLE_SHOPS',
    LOAD_FORMATS = 'LKP/COMMON/LOAD_FORMATS',
    LOAD_CITIES = 'LKP/COMMON/LOAD_CITIES',
    FILTER_SHOPS = 'LKP/COMMON/FILTER_SHOPS',
    LOAD_FILTER_SHOPS = 'LKP/COMMON/LOAD_FILTER_SHOPS',
    LOAD_CHECK_SHOPS = 'LKP/COMMON/LOAD_CHECK_SHOPS',

    AVAILABLE_PRODUCERS = 'LKP/COMMON/AVAILABLE_PRODUCERS',
    LOAD_AVAILABLE_PRODUCERS = 'LKP/COMMON/LOAD_AVAILABLE_PRODUCERS',
    AVAILABLE_WARES_GROUPS = 'LKP/COMMON/AVAILABLE_WARES_GROUPS',
    LOAD_AVAILABLE_WARES_GROUPS = 'LKP/COMMON/LOAD_AVAILABLE_WARES_GROUPS',

    AVAILABLE_TEMP_MODES = 'LKP/COMMON/AVAILABLE_TEMP_MODES',
    LOAD_AVAILABLE_TEMP_MODES = 'LKP/COMMON/LOAD_AVAILABLE_TEMP_MODES',
}

export const commonActions = {
    getShops: (payload?: any) =>
        ({
            type: COMMON_ACTIONS.GET_SHOPS,
            payload,
        } as const),
    loadShops: (payload: IValue[]) =>
        ({
            type: COMMON_ACTIONS.LOAD_SHOPS,
            payload,
        } as const),
    getSegments: (payload?: any) =>
        ({
            type: COMMON_ACTIONS.GET_SEGMENTS,
            payload,
        } as const),
    loadSegments: (payload: IValue[]) =>
        ({
            type: COMMON_ACTIONS.LOAD_SEGMENTS,
            payload,
        } as const),
    getAvailableShops: (payload: ISupplier) =>
        ({
            type: COMMON_ACTIONS.AVAILABLE_SHOPS,
            payload,
        } as const),
    loadAvailableShops: (payload: IAvailableShops[]) =>
        ({
            type: COMMON_ACTIONS.LOAD_AVAILABLE_SHOPS,
            payload,
        } as const),
    loadAvailableCities: (payload: IValue[]) =>
        ({
            type: COMMON_ACTIONS.LOAD_CITIES,
            payload,
        } as const),
    loadAvailableFormats: (payload: IValue[]) =>
        ({
            type: COMMON_ACTIONS.LOAD_FORMATS,
            payload,
        } as const),
    getFilterShops: (payload: any) =>
        ({
            type: COMMON_ACTIONS.FILTER_SHOPS,
            payload,
        } as const),
    loadFilterShops: (payload: IAvailableShops[]) =>
        ({
            type: COMMON_ACTIONS.LOAD_FILTER_SHOPS,
            payload,
        } as const),
    loadCheckShops: (payload: IAvailableShops[]) =>
        ({
            type: COMMON_ACTIONS.LOAD_CHECK_SHOPS,
            payload,
        } as const),

    getAvailableProducers: (payload: ISupplier) =>
        ({
            type: COMMON_ACTIONS.AVAILABLE_PRODUCERS,
            payload,
        } as const),
    loadAvailableProducers: (payload: IValue[]) =>
        ({
            type: COMMON_ACTIONS.LOAD_AVAILABLE_PRODUCERS,
            payload,
        } as const),

    getAvailableWaresGroups: (payload: ISupplier) =>
        ({
            type: COMMON_ACTIONS.AVAILABLE_WARES_GROUPS,
            payload,
        } as const),
    loadAvailableWaresGroups: (payload: IValue[]) =>
        ({
            type: COMMON_ACTIONS.LOAD_AVAILABLE_WARES_GROUPS,
            payload,
        } as const),

    getAvailableTempModes: (payload: ISupplier) =>
        ({
            type: COMMON_ACTIONS.AVAILABLE_TEMP_MODES,
            payload,
        } as const),
    loadAvailableTempModes: (payload: IValue[]) =>
        ({
            type: COMMON_ACTIONS.LOAD_AVAILABLE_TEMP_MODES,
            payload,
        } as const),
}

export type CommonActionsType = InferActionsTypes<typeof commonActions>
