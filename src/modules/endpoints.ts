import { IEndpoints } from "types"

export const AUTH_ME = 'auth/me'
export const AUTH_LOGIN = 'auth/login'
export const AUTH_LOGOUT = 'auth/logout'
export const AUTH_REFRESH_TOKEN = 'auth/tokenrefresh'
export const HOME_TEST = 'home/test'
export const HOME_TEST2 = 'home/test2'

export const ENDPOINTS: IEndpoints  = {

    //---------------------------------------------------------
    //Authentication
    [AUTH_ME]: {
        uri: '/auth/me',
        method: 'GET'
    },
    [AUTH_LOGIN]: {
        uri: '/auth/login',
        method: 'POST'
    },
    [AUTH_LOGOUT]: {
        uri: '/auth/logout',
        method: 'DELETE'
    },
    [AUTH_REFRESH_TOKEN]: {
        uri: '/auth/tokenrefresh',
        method: 'POST'
    },

    //---------------------------------------------------------
    //Home
    [HOME_TEST]: {
        uri: '/test',
        method: 'GET'
    },
    [HOME_TEST2]: {
        uri: '/test',
        method: 'GET'
    }
}