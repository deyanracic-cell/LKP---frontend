/* eslint-disable */

import { IServices } from 'types';
import { ServicesActionsType, SERVICES_ACTIONS } from 'redux/actions';

const initialState: IServices = {
    penaltyRegistryVisible: false,
};

export type InitialStateType = typeof initialState;

export const servicesReducer = (
    state = initialState,
    action: ServicesActionsType,
): InitialStateType => {
    switch (action.type) {
        case SERVICES_ACTIONS.SET_PENALTY_REGISTRY_VISIBLE:
            return {
                ...state,
                penaltyRegistryVisible: action.payload,
            };
        default:
            return state;
    }
};
