import { InferActionsTypes } from 'redux/store'
import { IAuth, ILogin } from 'types'

export enum AUTH_ACTIONS {
    SIGN_IN = 'LKP/AUTH/SIGN_IN',
    LOGOUT = 'LKP/AUTH/LOGOUT',
    SIGN_UP = 'LKP/AUTH/SIGN_UP',
    SET_AUTH = 'LKP/AUTH/SET_AUTH',
    REFRESH_TOKEN = 'LKP/AUTH/REFRESH_TOKEN',
    TOKEN_IS_REFRESH = 'LKP/AUTH/TOKEN_IS_REFRESH',
}

export const authActions = {
    setAuthInfo: (payload: IAuth) =>
        ({
            type: AUTH_ACTIONS.SET_AUTH,
            payload,
        } as const),
    refreshToken: (payload: string) =>
        ({
            type: AUTH_ACTIONS.REFRESH_TOKEN,
            payload,
        } as const),
    tokenIsRefresh: (payload: boolean) =>
        ({
            type: AUTH_ACTIONS.TOKEN_IS_REFRESH,
            payload,
        } as const),
    signIn: (payload: ILogin) =>
        ({
            type: AUTH_ACTIONS.SIGN_IN,
            payload,
        } as const),
    logout: (payload?: any) =>
        ({
            type: AUTH_ACTIONS.LOGOUT,
            payload,
        } as const),
}

export type AuthActionsType = InferActionsTypes<typeof authActions>
