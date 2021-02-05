import { InferActionsTypes } from 'redux/store'
import { IUndersupply } from 'types'

export enum UNDERSUPPLY_ACTIONS {
    LOAD_TABLE_CONTENT = 'LKP/UNDERSUPPLY/SUPPLIER/LOAD_TABLE_CONTENT',
    GET_TABLE_CONTENT = 'LKP/UNDERSUPPLY/SUPPLIER/GET_TABLE_CONTENT'
}

export const undersupplyActions = {
    loadTableContent: (payload: any) => ({ //IUndersupply
        type: UNDERSUPPLY_ACTIONS.LOAD_TABLE_CONTENT,
        payload
    } as const),
    getTableContent: () => ({
        type: UNDERSUPPLY_ACTIONS.GET_TABLE_CONTENT
    } as const)
}

export type UndersupplyActionsType = InferActionsTypes<typeof undersupplyActions>