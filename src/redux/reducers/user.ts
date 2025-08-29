/* eslint-disable */

import { USER_ACTIONS, UserActionsType } from 'redux/actions';
import { IUser } from 'types';

const initialState: IUser = {
    login: null as string | null,
    uuid: null as string | null,
    email: null as string | null,
    avatar: null as string | null,
    name: null as string | null,
    roles: [] as string[],
    // notUsePhone: null as boolean | null,
    phone: null as string | null,
    suppliers: [],
    currentSupplier: {
        id: '',
        value: '',
    },
    smsWasSend: null as boolean | null,
    unauth: {
        login: '',
        notUsePhone: null,
        phone: '',
        smsWasSend: null as boolean | null,
        showPassword: null as boolean | null,
        showPhone: null as boolean | null,
    },
    objLegitimacy: [],
    needChkLegitimacy: false as boolean,
    questionnaireRequired: false as boolean,
    questionnaireCanEdit: false as boolean,
    lkp_1cUrl: null as string | null,
    inn: '',
    type: '',
    isAvailable1C: true,
};

export interface IMainRouterProps {
    accessToken: string | null;
    appInitialized: boolean;
    roles: string[];
}

export type InitialStateType = typeof initialState;

export const userReducer = (state = initialState, action: UserActionsType): InitialStateType => {
    switch (action.type) {
        case USER_ACTIONS.SET_USER:
            return {
                ...state,
                ...action.payload,
            };
        case USER_ACTIONS.SET_CURRENT_SUPPLIER:
            return {
                ...state,
                currentSupplier: action.payload,
            };
        case USER_ACTIONS.CLEAR_USER:
            return initialState;
        case USER_ACTIONS.SMS_WAS_SEND:
            return {
                ...state,
                unauth: {
                    ...state.unauth,
                    smsWasSend: action.payload,
                },
            };
        case USER_ACTIONS.SET_UNAUTH_USER_PHONE:
            return {
                ...state,
                unauth: {
                    ...state.unauth,
                    phone: action.payload,
                },
            };
        case USER_ACTIONS.SET_UNAUTH_USER:
            return {
                ...state,
                unauth: action.payload,
            };
        case USER_ACTIONS.SHOW_PASSWORD:
            return {
                ...state,
                unauth: {
                    ...state.unauth,
                    showPassword: action.payload,
                },
            };
        case USER_ACTIONS.SHOW_PHONE:
            return {
                ...state,
                unauth: {
                    ...state.unauth,
                    showPhone: action.payload,
                },
            };
        case USER_ACTIONS.NOT_USE_PHONE:
            return {
                ...state,
                unauth: {
                    ...state.unauth,
                    notUsePhone: action.payload,
                },
            };
        case USER_ACTIONS.IS_AVAILABLE_1C:
            return {
                ...state,
                isAvailable1C: action.payload,
            };
        case USER_ACTIONS.CHANGE_QUESTIONNAIRE_CAN_EDIT:
            return {
                ...state,
                questionnaireCanEdit: action.payload,
            };
        default:
            return state;
    }
};
