import { all } from 'redux-saga/effects';
import apiSaga from "./api"
import appSaga from "./app"
import authSaga from "./auth"
import homeSaga from "./home"
import undersupplySaga from './undersupply'
import commonSaga from './common'

export default function* rootSaga() {
    yield all([
        apiSaga(),
        appSaga(),
        authSaga(),
        commonSaga(),
        homeSaga(),
        undersupplySaga(),
    ]);
}