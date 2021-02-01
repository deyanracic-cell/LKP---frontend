import { call, delay, put, takeLatest } from "redux-saga/effects"
import { authActions, AuthActionsType, APP_ACTIONS, appActions } from "redux/actions"
import { message } from "antd"
import { lsToken } from "modules/local_storage/token";


function *refreshToken() {
    const token = yield lsToken().data
    if(token && token.refresh_token)
        yield put(authActions.refreshToken(token.refresh_token))
}

function* appIntializeWorker(action: AuthActionsType) {
    try {
        yield call(refreshToken)
        yield delay(200)
        yield put(appActions.initializedSuccess(true))
    } catch (error) {
        message.error('Ошибка при инициализации приложения: ' + error, 4)
    }
}

export default function* watchApp() {
    yield takeLatest(APP_ACTIONS.INITIALIZE, appIntializeWorker)
}