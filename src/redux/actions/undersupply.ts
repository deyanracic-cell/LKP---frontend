import { InferActionsTypes } from 'redux/store'
import { IUndersupply } from 'types'

export enum UNDERSUPPLY_ACTIONS {
    GET_TABLE_CONTENT = 'LKP/UNDERSUPPLY/SUPPLIER/GET_TABLE_CONTENT',
    LOAD_TABLE_CONTENT = 'LKP/UNDERSUPPLY/SUPPLIER/LOAD_TABLE_CONTENT',
    GET_REASONS = 'LKP/UNDERSUPPLY/SUPPLIER/GET_REASONS',
    LOAD_REASONS = 'LKP/UNDERSUPPLY/SUPPLIER/LOAD_REASONS',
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
    } as const)
}

export type UndersupplyActionsType = InferActionsTypes<typeof undersupplyActions>