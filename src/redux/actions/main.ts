/* eslint-disable */

import { InferActionsTypes } from 'redux/store';

export enum MAIN_ACTIONS {
    INITIALIZE = 'LKP/MAIN/INITIALIZE',
}

export const mainActions = {
    initializeApp: (payload: any) =>
        ({
            type: MAIN_ACTIONS.INITIALIZE,
            payload,
        }) as const,
};

export type MainActionsType = InferActionsTypes<typeof mainActions>;
