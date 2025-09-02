/* eslint-disable */

import { IApp } from 'types';
import { AppActionsType, APP_ACTIONS } from 'redux/actions';

const initialState: IApp = {
    Initialized: false,
    MenuFold: false,
    ModalLegitimacy: true,
};

export type InitialStateType = typeof initialState;
export const appReducer = (state = initialState, action: AppActionsType): InitialStateType => {
    switch (action.type) {
        case APP_ACTIONS.INITIALIZE:
            return {
                ...state,
                Initialized: false,
            };
        case APP_ACTIONS.INITIALIZED_SUCCESS:
            return {
                ...state,
                Initialized: true,
            };
        case APP_ACTIONS.MENU_FOLD:
            return {
                ...state,
                MenuFold: action.payload,
            };
        case APP_ACTIONS.MODAL_LEGITIMACY:
            return {
                ...state,
                ModalLegitimacy: action.payload,
            };
        default:
            return state;
    }
};
