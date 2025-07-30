/* eslint-disable */

import { call, put, takeLatest, select } from "redux-saga/effects"
import {
    authActions,
    AuthActionsType,
    userActions,
    AUTH_ACTIONS,
} from "redux/actions"
import {
    IAuth,
    ILogin,
    IUser,
    ICheckLogin,
    ISendSms,
    IConfirmSms,
    IUnAuthUser,
    ICustomApiError,
} from "types"
import * as _ from "lodash"
import api from "modules/api"
import {
    AUTH_LOGIN,
    AUTH_LOGOUT,
    AUTH_REFRESH_TOKEN,
    AUTH_CHECK_FORM,
    AUTH_SEND_SMS,
    AUTH_CONFIRM_SMS,
    AUTH_SEND_LEGITIMACY,
} from "modules/endpoints"
import { lsDeleteToken, lsSaveToken } from "modules/local_storage/token"
import { authMe } from "modules/auth"
import { openNotification } from "modules/common"
import { IRootState } from "redux/reducers/state"
import { selectUserState } from "selectors"

const authInfo = ["accessToken", "refreshToken", "expiresIn"]
const sendSmsUser = ["login", "phone"]
const unAuthUser = [
    "login",
    "phone",
    "notUsePhone",
    "smsWasSend",
    "showPassword",
    "showPhone",
]
const getUnauth = (state: IRootState): IUnAuthUser => state.user.unauth

const user = (payload: ILogin) => {
    return {
        user: payload,
    }
}
const userSms = (payload: IConfirmSms) => {
    return {
        ...payload,
    }
}
const userLegitimacy = (payload: []) => {
    return {
        legitimacy: payload,
    }
}
const userSendSms = (payload: ISendSms) => {
    return {
        ...payload,
    }
}

const signIn = (payload: ILogin) => {
    return api.fetch(AUTH_LOGIN, {}, user(payload))
}

const checkLogin = (payload: ICheckLogin) => {
    return api.fetch(AUTH_CHECK_FORM, { login: payload.login })
}

const sendSms = (payload: ISendSms) => {
    return api.fetch(AUTH_SEND_SMS, {}, userSendSms(payload))
}

const confirmSms = (payload: IConfirmSms) => {
    return api.fetch(AUTH_CONFIRM_SMS, {}, userSms(payload))
}

const logout = () => {
    return api.fetch(AUTH_LOGOUT, {})
}

function refreshToken(payload: string) {
    return api.fetchWithoutAuth(
        AUTH_REFRESH_TOKEN,
        {},
        {
            refreshToken: payload,
        }
    )
}

const sendLegitimacy = (payload: []) => {
    return api.fetch(AUTH_SEND_LEGITIMACY, {}, userLegitimacy(payload))
}

function* setAuthWorker(action: AuthActionsType) {
    try {
        if (action.payload.accessToken) {
            const { data }: { data: IUser } = yield call(authMe as any)
            yield put(userActions.setUser(_.omit(data, authInfo) as IUser))
        } else {
            yield lsDeleteToken()
            yield put(userActions.clearUser())
        }
    } catch (error) {
        openNotification("error", "Ошибка при авторизации ", "" + error)
    }
}

function* signInWorker(action: AuthActionsType) {
    try {
        const { resultCode, messages, data } = yield call(
            signIn as any,
            action.payload
        )

        if (resultCode === 1) {
            openNotification("error", "Ошибка при авторизации ", messages[0])
            return
        }

        const store: IUnAuthUser = yield select(getUnauth)

        if (store.notUsePhone) {
            yield lsSaveToken({ data: data })
            yield put(authActions.setAuthInfo(_.pick(data, authInfo) as IAuth))
            yield call(authMe as any)

            // проверяем состояние пользователя для перенаправления
            const userState: IUser = yield select(selectUserState)
            if (
                (userState.type !== "outsourcing" &&
                    userState.questionnaireRequired &&
                    userState.questionnaireCanEdit) ||
                (userState.type !== "outsourcing" &&
                    userState.questionnaireRequired &&
                    userState.questionnaireCanEdit === null)
            ) {
                action.payload.navigate("/questionnaire", { replace: true })
            } else {
                action.payload.navigate("/", { replace: true })
            }
        } else {
            // открываем страницу с вводом телефона
            yield put(userActions.showPhone(true))
        }
    } catch (error: unknown) {
        const err = error as ICustomApiError
        const data = err?.data

        const hasErrorStatus =
            data &&
            typeof data === "object" &&
            ["services_status", "cities_status", "overall_status"].some(
                (key) => data[key] === "error"
            )

        if (hasErrorStatus) {
            console.warn("Ошибка в одном из статусов:", data)
            yield put(userActions.setAvailable1C(false))
        } else {
            const errorText =
                err.message ||
                err.detail ||
                err.messages?.[0] ||
                "неизвестная ошибка"

            openNotification("error", "Ошибка при авторизации ", errorText)
        }
    }
}

function* checkLoginWorker(action: AuthActionsType) {
    try {
        const { resultCode, messages, data } = yield call(
            checkLogin as any,
            action.payload
        )
        if (resultCode === 1) {
            openNotification("error", "Ошибка при авторизации", messages[0])
            return
        }

        yield put(
            userActions.setUnAuthUser(_.pick(data, unAuthUser) as IUnAuthUser)
        )
        if (data.phone && !data.notUsePhone) {
            // если телефон подтвержден, авторизуем через код
            yield put(
                authActions.sendSms(
                    _.pick(
                        data,
                        sendSmsUser,
                        action.payload.navigate
                    ) as ISendSms
                )
            )
        } else {
            yield put(userActions.showPassword(true))
        }
    } catch (error) {
        openNotification("error", "Ошибка при авторизации ", "" + error)
    }
}

function* sendSmsWorker(action: AuthActionsType) {
    yield put(userActions.smsWasSend(false))
    try {
        if (!("login" in action.payload) || action.payload["login"] === "") {
            yield put(userActions.clearUser())
            // yield put(push('/login'))
            action.payload.navigate("/", { replace: true })
            return
        }
        const { resultCode, messages } = yield call(
            sendSms as any,
            action.payload
        )
        if (resultCode === 1) {
            openNotification("error", "Ошибка при отправке sms ", messages[0])
            yield put(userActions.showPhone(false))
            return
        }
        yield put(userActions.showPhone(true))
        yield put(userActions.setUnAuthUserPhone(action.payload.phone))
        yield put(userActions.smsWasSend(true))
    } catch (error) {
        openNotification("error", "Ошибка при отправке sms ", "" + error)
        yield put(userActions.showPhone(false))
    }
}

function* confirmSmsWorker(action: AuthActionsType) {
    try {
        const { resultCode, messages, data } = yield call(
            confirmSms as any,
            action.payload
        )
        if (resultCode === 1) {
            openNotification(
                "error",
                "Ошибка при подтверждении кода ",
                messages[0]
            )
            return
        }
        yield put(userActions.smsWasSend(false))

        yield lsSaveToken({ data: data })
        yield put(authActions.setAuthInfo(_.pick(data, authInfo) as IAuth))
        yield call(authMe as any)
        // yield put(push('/'))

        // проверяем состояние пользователя для перенаправления
        const userState: IUser = yield select(selectUserState)
        if (
            (userState.type !== "outsourcing" &&
                userState.questionnaireRequired &&
                userState.questionnaireCanEdit) ||
            (userState.type !== "outsourcing" &&
                userState.questionnaireRequired &&
                userState.questionnaireCanEdit === null)
        ) {
            action.payload.navigate("/questionnaire", {
                replace: true,
            })
        } else {
            action.payload.navigate("/", { replace: true })
        }
    } catch (error) {
        openNotification("error", "Ошибка при подтверждении кода ", "" + error)
    }
}

function* logoutInWorker(action: AuthActionsType) {
    try {
        const { resultCode } = yield call(logout)

        if (resultCode === 0) {
            yield put(
                authActions.setAuthInfo({
                    accessToken: null,
                    refreshToken: null,
                    expiresIn: 0,
                    tokenIsRefresh: false,
                })
            )

            action.payload.navigate("/", { replace: true })
        }
    } catch (error) {
        openNotification("error", "Ошибка при разлогинивании", "" + error)
    }
}

function* refreshTokenWorker(action: AuthActionsType) {
    try {
        yield put(authActions.tokenIsRefresh(true))
        const { data } = yield call(refreshToken as any, action.payload)

        yield lsSaveToken({ data: data })
        yield put(authActions.setAuthInfo(_.pick(data, authInfo) as IAuth))
    } catch (error) {
        yield lsDeleteToken()
        yield put(userActions.clearUser())
    } finally {
        yield put(authActions.tokenIsRefresh(false))
    }
}

function* sendLegitimacyWorker(action: AuthActionsType) {
    try {
        yield call(sendLegitimacy as any, action.payload.list)
        const { data }: { data: IUser } = yield call(authMe as any)
        yield put(userActions.setUser(_.omit(data, authInfo) as IUser))
    } catch (error) {
    } finally {
        // yield put(push('/'))
        action.payload.navigate("/", { replace: true })
    }
}

export default function* watchAuth() {
    yield takeLatest(AUTH_ACTIONS.SET_AUTH, setAuthWorker)
    yield takeLatest(AUTH_ACTIONS.SIGN_IN, signInWorker)
    yield takeLatest(AUTH_ACTIONS.LOGOUT, logoutInWorker)
    yield takeLatest(AUTH_ACTIONS.REFRESH_TOKEN, refreshTokenWorker)
    yield takeLatest(AUTH_ACTIONS.CHECK_LOGIN, checkLoginWorker)
    yield takeLatest(AUTH_ACTIONS.SEND_SMS, sendSmsWorker)
    yield takeLatest(AUTH_ACTIONS.CONFIRM_SMS, confirmSmsWorker)
    yield takeLatest(AUTH_ACTIONS.SEND_LEGITIMACY, sendLegitimacyWorker)
}
