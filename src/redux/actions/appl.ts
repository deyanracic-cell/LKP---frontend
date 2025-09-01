/* eslint-disable */

import { InferActionsTypes } from 'redux/store';

export enum APP_ACTIONS {
    INITIALIZE = 'LKP/APP/INITIALIZE',
    INITIALIZED_SUCCESS = 'LKP/APP/INITIALIZED_SUCCESS',
    MENU_FOLD = 'MENU_FOLD',
    MODAL_LEGITIMACY = 'MODAL_LEGITIMACY',
}

export const appActions = {
    initializeApp: (payload: any) =>
        ({
            type: APP_ACTIONS.INITIALIZE,
            payload,
        }) as const,
    initializedSuccess: (payload: any) =>
        ({
            type: APP_ACTIONS.INITIALIZED_SUCCESS,
            payload,
        }) as const,
    menuFold: (payload: boolean) =>
        ({
            type: APP_ACTIONS.MENU_FOLD,
            payload,
        }) as const,
    modalLegitimacy: (payload: boolean) =>
        ({
            type: APP_ACTIONS.MODAL_LEGITIMACY,
            payload,
        }) as const,
};

export type AppActionsType = InferActionsTypes<typeof appActions>;
