/* eslint-disable */

import { IUndersupply, StatusType, DateTypeUndersupply } from 'types';

import { UndersupplyActionsType, UNDERSUPPLY_ACTIONS } from 'redux/actions';

const initialState: IUndersupply = {
    status: {
        id: 'undersupply',
        value: 'Недопоставка',
    } as StatusType,
    period: {
        startDate: {
            dayjs: undefined,
            dateString: '01.01.0001',
        } as DateTypeUndersupply,
        endDate: {
            dayjs: undefined,
            dateString: '01.01.0001',
        } as DateTypeUndersupply,
    },
    loading: false,
};

export type InitialStateType = typeof initialState;

export const undersupplyReducer = (
    state = initialState,
    action: UndersupplyActionsType,
): InitialStateType => {
    switch (action.type) {
        case UNDERSUPPLY_ACTIONS.SET_STATUS:
            return {
                ...state,
                status: action.payload,
            };
        case UNDERSUPPLY_ACTIONS.SET_PERIOD:
            return {
                ...state,
                period: action.payload,
            };
        case UNDERSUPPLY_ACTIONS.LOADING:
            return {
                ...state,
                loading: action.payload,
            };
        default:
            return state;
    }
};
