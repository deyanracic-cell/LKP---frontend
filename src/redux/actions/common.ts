import { InferActionsTypes } from 'redux/store'
import {ShopsType} from "types";

export enum COMMON_ACTIONS {
    GET_SHOPS = 'LKP/COMMON/GET_SHOPS',
    LOAD_SHOPS = 'LKP/COMMON/LOAD_SHOPS',
}

export const commonActions = {
    getShops: () => ({
        type: COMMON_ACTIONS.GET_SHOPS
    } as const),
    loadShops: (payload: ShopsType) => ({
        type: COMMON_ACTIONS.LOAD_SHOPS,
        payload
    } as const)
}

export type CommonActionsType = InferActionsTypes<typeof commonActions>