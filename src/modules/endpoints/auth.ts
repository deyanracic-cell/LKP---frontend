import { API_VERSION } from './base';

export const AUTH_ME = `${API_VERSION}/auth/me`;
export const AUTH_LOGIN = `${API_VERSION}/auth/login`;
export const AUTH_LOGOUT = `${API_VERSION}/auth/logout`;
export const AUTH_REFRESH_TOKEN = `${API_VERSION}/auth/tokenrefresh`;
export const AUTH_CHECK_FORM = `${API_VERSION}/auth/check_form`;
export const AUTH_SEND_SMS = `${API_VERSION}/auth/sms`;
// export const AUTH_SMS_RESULT = `${API_VERSION}/auth/sms_result`
export const AUTH_CONFIRM_SMS = `${API_VERSION}/auth/confirm_sms`;
export const AUTH_SEND_LEGITIMACY = `${API_VERSION}/auth/send_legitimacy`;

export const AUTH_ENDPOINTS = {
    // ---------------------------------------------------------
    // Authentication
    [AUTH_ME]: {
        uri: AUTH_ME,
        method: 'GET',
        parameters: [],
    },
    [AUTH_LOGIN]: {
        uri: AUTH_LOGIN,
        method: 'POST',
        parameters: [],
    },
    [AUTH_LOGOUT]: {
        uri: AUTH_LOGOUT,
        method: 'GET',
        parameters: [],
    },
    [AUTH_REFRESH_TOKEN]: {
        uri: AUTH_REFRESH_TOKEN,
        method: 'POST',
        parameters: [],
    },
    [AUTH_CHECK_FORM]: {
        uri: AUTH_CHECK_FORM,
        method: 'GET',
        parameters: ['login'],
    },
    [AUTH_SEND_SMS]: {
        uri: AUTH_SEND_SMS,
        method: 'POST',
        parameters: [
            // 'login',
            // 'phone'
        ],
    },
    [AUTH_CONFIRM_SMS]: {
        uri: AUTH_CONFIRM_SMS,
        method: 'POST',
        parameters: [],
    },
    // [AUTH_SMS_RESULT]: {
    //     uri: AUTH_SMS_RESULT,
    //     method: 'GET',
    //     parameters: ['login', 'phone'],
    // },
    [AUTH_SEND_LEGITIMACY]: {
        uri: AUTH_SEND_LEGITIMACY,
        method: 'POST',
        parameters: [],
    },
};
