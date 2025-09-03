import { openNotification } from 'modules/common';
import { lsToken } from 'modules/local_storage/token';
import { APP_ACTIONS, appActions, authActions } from 'redux/actions';
import { call, delay, put, takeLatest } from 'redux-saga/effects';
import { ITokenData } from 'types';

function* refreshToken() {
    const token: ITokenData = yield lsToken().data;
    if (token && token.refreshToken) yield put(authActions.refreshToken(token.refreshToken));
}

function* appIntializeWorker() {
    try {
        yield call(refreshToken);
        yield delay(200);
        yield put(appActions.initializedSuccess(true));
    } catch (error) {
        openNotification('error', 'Ошибка', 'при инициализации приложения');
    }
}

export default function* watchApp() {
    yield takeLatest(APP_ACTIONS.INITIALIZE, appIntializeWorker);
}
