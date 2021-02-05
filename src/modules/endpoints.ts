import {IEndpoints} from "types"

export const AUTH_ME = 'auth/me'
export const AUTH_LOGIN = 'auth/login'
export const AUTH_LOGOUT = 'auth/logout'
export const AUTH_REFRESH_TOKEN = 'auth/tokenrefresh'
export const HOME_TEST = 'home/test'
export const HOME_TEST2 = 'home/test2'
export const UNDERSUPPLY_TABLE_CONTENT = '/comm/undersupply/supplier/tableComposition'

export const ENDPOINTS: IEndpoints = {

    //---------------------------------------------------------
    //Authentication
    [AUTH_ME]: {
        uri: '/auth/me',
        method: 'GET',
        parameters: []
    },
    [AUTH_LOGIN]: {
        uri: '/auth/login',
        method: 'POST',
        parameters: []
    },
    [AUTH_LOGOUT]: {
        uri: '/auth/logout',
        method: 'DELETE',
        parameters: []
    },
    [AUTH_REFRESH_TOKEN]: {
        uri: '/auth/tokenrefresh',
        method: 'POST',
        parameters: []
    },

    //---------------------------------------------------------
    //Home
    [HOME_TEST]: {
        uri: '/test',
        method: 'GET',
        parameters: []
    },
    [HOME_TEST2]: {
        uri: '/test',
        method: 'GET',
        parameters: []
    },

    //---------------------------------------------------------
    //Undersupply
    [UNDERSUPPLY_TABLE_CONTENT]: {
        uri: '/comm/undersupply/supplier/tableComposition',
        method: 'GET',
        parameters: ['supplierCode', 'orderStatus']
    },

}