/* eslint-disable */

import { InferActionsTypes } from 'redux/store';

export enum API_ACTIONS {
    FETCH_START = 'FETCH_START_',
    FETCH_SUCCESS = 'FETCH_SUCCESS_',
    FETCH_FAILURE = 'FETCH_FAILURE_',
}

export const apiActions = {
    fetch: (endpoint: string, payload: any) => ({
        type: `${API_ACTIONS.FETCH_START}${endpoint.toUpperCase()}`,
        payload,
    }),
    fetchSuccess: (endpoint: string, payload: any) => ({
        type: `${API_ACTIONS.FETCH_SUCCESS}${endpoint.toUpperCase()}`,
        payload,
    }),
    fetchFailure: (endpoint: string, payload: any) => ({
        type: `${API_ACTIONS.FETCH_FAILURE}${endpoint.toUpperCase()}`,
        payload,
    }),
};

export type ApiActionsType = InferActionsTypes<typeof apiActions>;
