/* eslint-disable */

import { takeEvery, put } from "redux-saga/effects"
import api from "modules/api"
import { apiActions, API_ACTIONS } from "redux/actions"

export function* onApiLoad({ payload, type }: any) {
    const actionType: string = type
        .replace(API_ACTIONS.FETCH_START, "")
        .toLowerCase()
    try {
        const response: { messages: string; data: any; resultCode: number } =
            yield api.fetch(
                actionType,
                payload.parameters,
                payload.data,
                payload.query,
                payload.contentType
            )
        yield put(apiActions.fetchSuccess(actionType, response))
    } catch (e) {
        yield put(apiActions.fetchFailure(actionType, e))
    }
}

export default function* watchApiLoad() {
    yield takeEvery(
        (action: any) => action.type.startsWith(API_ACTIONS.FETCH_START),
        onApiLoad
    )
}
