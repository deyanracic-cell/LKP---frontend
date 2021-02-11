import {put, takeLatest} from "redux-saga/effects"
import {commonActions, CommonActionsType, COMMON_ACTIONS} from "redux/actions"
import api from "modules/api"
import {COMMON_SHOPS, COMMON_SUPPLIERS} from "modules/endpoints"

function* ShopsWorker(action: CommonActionsType) {
    try {
        const response = yield api.fetch(COMMON_SHOPS)
        yield put(commonActions.loadShops(response.data))
    } catch (e) {
        alert(`Error: ${e.message}`)
    }
}

export default function* watchCommon() {
    yield takeLatest(COMMON_ACTIONS.GET_SHOPS, ShopsWorker)
}



