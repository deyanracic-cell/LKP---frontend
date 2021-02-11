import {put, takeLatest} from "redux-saga/effects"
import {commonActions, CommonActionsType, COMMON_ACTIONS} from "redux/actions"
import api from "modules/api"
import {COMMON_SHOPS, COMMON_SUPPLIERS} from "modules/endpoints"

function* SuppliersWorker(action: CommonActionsType) {
    try {
        const response = yield api.fetch(COMMON_SUPPLIERS)
        yield put(commonActions.loadSuppliers(response.data))
        console.log(1111)
        if (response.data.length > 0) {
            console.log(2222)
            console.log(response.data[0])
            yield put(commonActions.setCurrentSupplier(response.data[0]))
            console.log(3333)
        }
    } catch (e) {
        alert(`Error: ${e.message}`)
    }
}

function* CurrentSupplierWorker(action: CommonActionsType) {
    try {
        yield put(commonActions.setCurrentSupplier(action))
    } catch (e) {
        alert(`Error: ${e.message}`)
    }
}

function* ShopsWorker(action: CommonActionsType) {
    try {
        const response = yield api.fetch(COMMON_SHOPS)
        yield put(commonActions.loadShops(response.data))
    } catch (e) {
        alert(`Error: ${e.message}`)
    }
}

export default function* watchCommon() {
    yield takeLatest(COMMON_ACTIONS.GET_SUPPLIERS, SuppliersWorker)
    yield takeLatest(COMMON_ACTIONS.GET_SHOPS, ShopsWorker)
    yield takeLatest(COMMON_ACTIONS.CHANGE_CURRENT_SUPPLIER, CurrentSupplierWorker)
}



