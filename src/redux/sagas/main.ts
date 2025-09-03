/* eslint-disable */

import { openNotification } from 'modules/common';
import { put, takeLatest } from 'redux-saga/effects';
import { mainActions, MainActionsType, MAIN_ACTIONS } from 'redux/actions';

function* HomeWorker(action: MainActionsType) {
    try {
        yield put(mainActions.initializeApp(''));
    } catch (e: any) {
        openNotification('error', 'Ошибка', `${e.message}`);
    }
}

export default function* watchHome() {
    yield takeLatest(MAIN_ACTIONS.INITIALIZE, HomeWorker);
}
