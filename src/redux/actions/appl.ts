import { InferActionsTypes } from 'redux/store'


export enum APP_ACTIONS {
    INITIALIZE = 'LKP/APP/INITIALIZE',
    INITIALIZED_SUCCESS = 'LKP/APP/INITIALIZED_SUCCESS'
}

export const appActions = {
    initializeApp: (payload: any) => ({
        type: APP_ACTIONS.INITIALIZE,
        payload
    } as const),
    initializedSuccess: (payload: any) => ({
        type: APP_ACTIONS.INITIALIZED_SUCCESS,
        payload
    } as const)
}

export type AppActionsType = InferActionsTypes<typeof appActions>