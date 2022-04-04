import { put, takeLatest } from 'redux-saga/effects'
import { commonActions, COMMON_ACTIONS } from 'redux/actions'
import api from 'modules/api'
import { COMMON_SHOPS, COMMON_SEGMENTS } from 'modules/endpoints'
import { ResponseShopsType, ResponseSegmentsType } from 'types'
import { message } from 'antd'
import { openNotification } from 'modules/common'

function* ShopsWorker() {
    try {
        const response: ResponseShopsType = yield api.fetch(COMMON_SHOPS)
        yield put(commonActions.loadShops(response.data))
    } catch (e) {
        openNotification('error', 'Ошибка', `${e.message}`)
    }
}

function* SegmentsWorker() {
    try {
        const response: ResponseSegmentsType = yield api.fetch(COMMON_SEGMENTS)
        yield put(commonActions.loadSegments(response.data))
    } catch (e) {
        openNotification('error', 'Ошибка', `${e.message}`)
    }
}

export default function* watchCommon() {
    yield takeLatest(COMMON_ACTIONS.GET_SHOPS, ShopsWorker)
    yield takeLatest(COMMON_ACTIONS.GET_SEGMENTS, SegmentsWorker)
}
