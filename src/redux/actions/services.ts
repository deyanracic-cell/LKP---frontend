/* eslint-disable */

import { InferActionsTypes } from 'redux/store';

export enum SERVICES_ACTIONS {
    SET_PENALTY_REGISTRY_VISIBLE = 'LKP/SERVICES/SET_PENALTY_REGISTRY_VISIBLE',
}

export const servicesActions = {
    setPenaltyRegistryVisible: (payload: boolean) =>
        ({
            type: SERVICES_ACTIONS.SET_PENALTY_REGISTRY_VISIBLE,
            payload,
        }) as const,
};

export type ServicesActionsType = InferActionsTypes<typeof servicesActions>;
