import { all } from 'redux-saga/effects';

import apiSaga from './api';
import appSaga from './app';
import authSaga from './auth';
import commonSaga from './common';
import invoicesSaga from './invoices';
import mainSaga from './main';
import priceChangeSaga from './priceChange';
import scheduleSaga from './scheduledelivery';
import userSaga from './user';

export default function* rootSaga() {
    yield all([
        apiSaga(),
        appSaga(),
        authSaga(),
        commonSaga(),
        mainSaga(),
        userSaga(),
        invoicesSaga(),
        scheduleSaga(),
        priceChangeSaga(),
    ]);
}
