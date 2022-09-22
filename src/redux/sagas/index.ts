import { all } from 'redux-saga/effects';
import apiSaga from "./api"
import appSaga from "./app"
import authSaga from "./auth"
import mainSaga from "./main"
import undersupplySaga from './undersupply'
import commonSaga from './common'
import userSaga from './user'
import invoicesSaga from './invoices'
import scheduleSaga from './scheduledelivery'
import priceChangeSaga from './priceChange'

export default function* rootSaga() {
    yield all([
        apiSaga(),
        appSaga(),
        authSaga(),
        commonSaga(),
        mainSaga(),
        undersupplySaga(),
        userSaga(),
        invoicesSaga(),
        scheduleSaga(),
        priceChangeSaga()
    ]);
}