import { InferActionsTypes } from 'redux/store'

export enum COMMON_ACTIONS {
    GET_SUPPLIERS = 'LKP/COMMON/GET_SUPPLIERS',
    LOAD_SUPPLIERS = 'LKP/COMMON/LOAD_SUPPLIERS',
    CHANGE_CURRENT_SUPPLIER = 'LKP/COMMON/CHANGE_CURRENT_SUPPLIER',
    SET_CURRENT_SUPPLIER = 'LKP/COMMON/SET_CURRENT_SUPPLIER',
    GET_SHOPS = 'LKP/COMMON/GET_SHOPS',
    LOAD_SHOPS = 'LKP/COMMON/LOAD_SHOPS',
}

export const commonActions = {
    getSuppliers: () => ({
        type: COMMON_ACTIONS.GET_SUPPLIERS
    } as const),
    loadSuppliers: (payload: any) => ({
        type: COMMON_ACTIONS.LOAD_SUPPLIERS,
        payload
    } as const),
    changeCurrentSupplier: (payload: any) => ({
        type: COMMON_ACTIONS.CHANGE_CURRENT_SUPPLIER,
        payload
    } as const),
    setCurrentSupplier: (payload: any) => ({
        type: COMMON_ACTIONS.SET_CURRENT_SUPPLIER,
        payload
    } as const),
    getShops: () => ({
        type: COMMON_ACTIONS.GET_SHOPS
    } as const),
    loadShops: (payload: any) => ({
        type: COMMON_ACTIONS.LOAD_SHOPS,
        payload
    } as const)
}

export type CommonActionsType = InferActionsTypes<typeof commonActions>