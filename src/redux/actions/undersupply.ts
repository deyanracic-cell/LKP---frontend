import { InferActionsTypes } from 'redux/store'
import { IUndersupply } from 'types'

export enum UNDERSUPPLY_ACTIONS {
    GET_TABLE_CONTENT = 'LKP/UNDERSUPPLY/SUPPLIER/GET_TABLE_CONTENT',
    LOAD_TABLE_CONTENT = 'LKP/UNDERSUPPLY/SUPPLIER/LOAD_TABLE_CONTENT',
    GET_REASONS = 'LKP/UNDERSUPPLY/SUPPLIER/GET_REASONS',
    LOAD_REASONS = 'LKP/UNDERSUPPLY/SUPPLIER/LOAD_REASONS',
    CHANGE_CURRENT_SUPPLIER = 'LKP/UNDERSUPPLY/CHANGE_CURRENT_SUPPLIER',
    SET_CURRENT_SUPPLIER = 'LKP/UNDERSUPPLY/SET_CURRENT_SUPPLIER',
}

export const undersupplyActions = {
    getTableContent: (payload: any) => ({
        type: UNDERSUPPLY_ACTIONS.GET_TABLE_CONTENT,
        payload
    } as const),
    loadTableContent: (payload: any) => ({ //IUndersupply
        type: UNDERSUPPLY_ACTIONS.LOAD_TABLE_CONTENT,
        payload
    } as const),
    getReasons: () => ({
        type: UNDERSUPPLY_ACTIONS.GET_REASONS
    } as const),
    loadReasons: (payload: any) => ({
        type: UNDERSUPPLY_ACTIONS.LOAD_REASONS,
        payload
    } as const),
    changeCurrentSupplier: (payload: any) => ({
        type: UNDERSUPPLY_ACTIONS.CHANGE_CURRENT_SUPPLIER,
        payload
    } as const),
    setCurrentSupplier: (payload: any) => ({
        type: UNDERSUPPLY_ACTIONS.SET_CURRENT_SUPPLIER,
        payload
    } as const),
}

export type UndersupplyActionsType = InferActionsTypes<typeof undersupplyActions>