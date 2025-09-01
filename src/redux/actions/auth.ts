/* eslint-disable */

import { InferActionsTypes } from 'redux/store';
import { IAuth, ILogin, ICheckLogin, ISendSms, IConfirmSms } from 'types';

export enum AUTH_ACTIONS {
    SIGN_IN = 'LKP/AUTH/SIGN_IN',
    LOGOUT = 'LKP/AUTH/LOGOUT',
    SIGN_UP = 'LKP/AUTH/SIGN_UP',
    SET_AUTH = 'LKP/AUTH/SET_AUTH',
    REFRESH_TOKEN = 'LKP/AUTH/REFRESH_TOKEN',
    TOKEN_IS_REFRESH = 'LKP/AUTH/TOKEN_IS_REFRESH',
    CHECK_LOGIN = 'LKP/AUTH/CHECK_LOGIN',
    SEND_SMS = 'SEND_SMS',
    CONFIRM_SMS = 'CONFIRM_SMS',
    SEND_LEGITIMACY = 'SEND_LEGITIMACY',
}

export const authActions = {
    setAuthInfo: (payload: IAuth) =>
        ({
            type: AUTH_ACTIONS.SET_AUTH,
            payload,
        }) as const,
    refreshToken: (payload: string) =>
        ({
            type: AUTH_ACTIONS.REFRESH_TOKEN,
            payload,
        }) as const,
    tokenIsRefresh: (payload: boolean) =>
        ({
            type: AUTH_ACTIONS.TOKEN_IS_REFRESH,
            payload,
        }) as const,
    signIn: (payload: ILogin) =>
        ({
            type: AUTH_ACTIONS.SIGN_IN,
            payload,
        }) as const,
    logout: (payload?: any) =>
        ({
            type: AUTH_ACTIONS.LOGOUT,
            payload,
        }) as const,
    checkLogin: (payload: ICheckLogin) =>
        ({
            type: AUTH_ACTIONS.CHECK_LOGIN,
            payload,
        }) as const,
    sendSms: (payload: ISendSms) =>
        ({
            type: AUTH_ACTIONS.SEND_SMS,
            payload,
        }) as const,
    confirmSms: (payload: IConfirmSms) =>
        ({
            type: AUTH_ACTIONS.CONFIRM_SMS,
            payload,
        }) as const,
    sendLegitimacy: (payload: any) =>
        ({
            type: AUTH_ACTIONS.SEND_LEGITIMACY,
            payload,
        }) as const,
};

export type AuthActionsType = InferActionsTypes<typeof authActions>;
