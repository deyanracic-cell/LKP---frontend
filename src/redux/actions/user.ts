/* eslint-disable */

import { InferActionsTypes } from 'redux/store';
import { ISupplier, IUnAuthUser, IUser } from 'types';

export enum USER_ACTIONS {
    SET_USER = 'LKP/AUTH/SET_USER',
    CLEAR_USER = 'LKP/AUTH/CLEAR_USER',
    SET_CURRENT_SUPPLIER = 'LKP/AUTH/SET_CURRENT_SUPPLIER',
    SMS_WAS_SEND = 'SMS_WAS_SEND',
    SET_UNAUTH_USER = 'SET_UNAUTH_USER',
    SET_UNAUTH_USER_PHONE = 'SET_UNAUTH_USER_PHONE',
    SHOW_PASSWORD = 'SHOW_PASSWORD',
    SHOW_PHONE = 'SHOW_PHONE',
    NOT_USE_PHONE = 'NOT_USE_PHONE',
    IS_AVAILABLE_1C = 'IS_AVAILABLE_1C',
    CHANGE_QUESTIONNAIRE_CAN_EDIT = 'CHANGE_QUESTIONNAIRE_CAN_EDIT',
}

export const userActions = {
    setUser: (payload: IUser) =>
        ({
            type: USER_ACTIONS.SET_USER,
            payload,
        }) as const,
    setCurrentSupplier: (payload: ISupplier) =>
        ({
            type: USER_ACTIONS.SET_CURRENT_SUPPLIER,
            payload,
        }) as const,
    clearUser: () =>
        ({
            type: USER_ACTIONS.CLEAR_USER,
        }) as const,
    setUnAuthUser: (payload: IUnAuthUser) =>
        ({
            type: USER_ACTIONS.SET_UNAUTH_USER,
            payload,
        }) as const,
    setUnAuthUserPhone: (payload: string) =>
        ({
            type: USER_ACTIONS.SET_UNAUTH_USER_PHONE,
            payload,
        }) as const,
    smsWasSend: (payload: boolean) =>
        ({
            type: USER_ACTIONS.SMS_WAS_SEND,
            payload,
        }) as const,
    showPassword: (payload: boolean) =>
        ({
            type: USER_ACTIONS.SHOW_PASSWORD,
            payload,
        }) as const,
    showPhone: (payload: boolean) =>
        ({
            type: USER_ACTIONS.SHOW_PHONE,
            payload,
        }) as const,
    setNotUsePhone: (payload: boolean) =>
        ({
            type: USER_ACTIONS.NOT_USE_PHONE,
            payload,
        }) as const,
    setAvailable1C: (payload: boolean) =>
        ({
            type: USER_ACTIONS.IS_AVAILABLE_1C,
            payload,
        }) as const,
    changeQuestionnaireCanEdit: (payload: boolean) =>
        ({
            type: USER_ACTIONS.CHANGE_QUESTIONNAIRE_CAN_EDIT,
            payload,
        }) as const,
};

export type UserActionsType = InferActionsTypes<typeof userActions>;
