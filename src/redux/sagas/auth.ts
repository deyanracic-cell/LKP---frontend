import { call, put, takeLatest } from 'redux-saga/effects'
import {
    authActions,
    AuthActionsType,
    userActions,
    AUTH_ACTIONS,
} from 'redux/actions'
import { IAuth, ILogin, IUser } from 'types'
import * as _ from 'lodash'
import { message } from 'antd'
import api from 'modules/api'
import { AUTH_LOGIN, AUTH_LOGOUT, AUTH_REFRESH_TOKEN } from 'modules/endpoints'
import { lsDeleteToken, lsSaveToken } from 'modules/local_storage/token'
import { authMe } from 'modules/auth'
import { push } from 'connected-react-router'

const authInfo = ['access_token', 'refresh_token', 'expires_in']

const user = (payload: ILogin) => {
    return {
        user: payload,
    }
}

const signIn = (payload: ILogin) => {
    return api.fetch(AUTH_LOGIN, [], user(payload))
}

const logout = () => {
    return api.fetch(AUTH_LOGOUT, [], null)
}

function refreshToken(payload: string) {
    return api.fetchWithoutAuth(AUTH_REFRESH_TOKEN, [], {
        refresh: payload,
    })
}

function* setAuthWorker(action: AuthActionsType) {
    try {
        if (action.payload.access_token) {
            const { data } = yield call(authMe as any)
            yield put(userActions.setUser(_.omit(data, authInfo) as IUser))
        } else {
            yield lsDeleteToken()
            yield put(userActions.clearUser())
        }
    } catch (error) {
        message.error('Ошибка при авторизации: ' + error, 4)
    }
}

function* signInWorker(action: AuthActionsType) {
    try {
        const { resultCode, messages, data } = yield call(
            signIn as any,
            action.payload
        )
        if (resultCode === 1) {
            message.error('Ошибка при авторизации: ' + messages[0], 4)
            return
        }

        yield lsSaveToken({ data: data })
        yield put(authActions.setAuthInfo(_.pick(data, authInfo) as IAuth))
        yield call(authMe as any)
        yield put(push('/'))
    } catch (error) {
        message.error('Ошибка при авторизации: ' + error, 4)
    }
}

function* logoutInWorker() {
    try {
        const { resultCode } = yield call(logout)

        if (resultCode === 0) {
            yield put(
                authActions.setAuthInfo({
                    access_token: null,
                    refresh_token: null,
                    expires_in: 0,
                    tokenIsRefresh: false,
                })
            )
            yield put(push('/'))
        }
    } catch (error) {}
}

function* refreshTokenWorker(action: AuthActionsType) {
    try {
        yield put(authActions.tokenIsRefresh(true))
        const { data } = yield call(refreshToken as any, action.payload)

        yield lsSaveToken({ data: data })
        yield put(authActions.setAuthInfo(_.pick(data, authInfo) as IAuth))
    } catch (error) {
    } finally {
        yield put(authActions.tokenIsRefresh(false))
    }
}

export default function* watchAuth() {
    yield takeLatest(AUTH_ACTIONS.SET_AUTH, setAuthWorker)
    yield takeLatest(AUTH_ACTIONS.SIGN_IN, signInWorker)
    yield takeLatest(AUTH_ACTIONS.LOGOUT, logoutInWorker)
    yield takeLatest(AUTH_ACTIONS.REFRESH_TOKEN, refreshTokenWorker)
}
