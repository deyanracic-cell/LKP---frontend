import { InferActionsTypes } from 'redux/store'
import { ShopsType, SegmentsType } from 'types'

export enum COMMON_ACTIONS {
    GET_SHOPS = 'LKP/COMMON/GET_SHOPS',
    LOAD_SHOPS = 'LKP/COMMON/LOAD_SHOPS',
    GET_SEGMENTS = 'LKP/COMMON/GET_SEGMENTS',
    LOAD_SEGMENTS = 'LKP/COMMON/LOAD_SEGMENTS',
}

export const commonActions = {
    getShops: () =>
        ({
            type: COMMON_ACTIONS.GET_SHOPS,
        } as const),
    loadShops: (payload: ShopsType) =>
        ({
            type: COMMON_ACTIONS.LOAD_SHOPS,
            payload,
        } as const),
    getSegments: () =>
        ({
            type: COMMON_ACTIONS.GET_SEGMENTS,
        } as const),
    loadSegments: (payload: SegmentsType) =>
        ({
            type: COMMON_ACTIONS.LOAD_SEGMENTS,
            payload,
        } as const),
}

export type CommonActionsType = InferActionsTypes<typeof commonActions>