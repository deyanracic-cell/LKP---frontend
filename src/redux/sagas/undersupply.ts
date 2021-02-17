import {put, takeLatest} from "redux-saga/effects"
import {undersupplyActions, UNDERSUPPLY_ACTIONS} from "redux/actions"
import api from "modules/api"
import {UNDERSUPPLY_TABLE_CONTENT, UNDERSUPPLY_REASONS} from "modules/endpoints"
import {
    SetStatusActionType,
    TableContentActionType,
    SetCurrentSupplierActionType,
    TableContentType,
    TableContentApiType
} from "types";

const uuidv4 = () => {
    // @ts-ignore
    return ([1e7] + -1e3 + -4e3 + -8e3 + -1e11).replace(/[018]/g, c =>
        (c ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> c / 4).toString(16)
    );
}

const getTableContent = (data: TableContentApiType[]) => {
    let tableContent: TableContentType[] = []
    data.forEach((element: TableContentApiType) => {
        tableContent.push({
            key: uuidv4(),
            orderDate: element.supplierOrder.value,
            orderNumber: element.supplierOrder.id,
            shop: element.shop.value,
            ttnNumber: element.numberTTN.value,
            receiptDatePlan: element.receiptDate.value,
            receiptDateFact: element.documentDate.value,
            name: element.nomenclature.value,
            code: element.nomenclature.id,
            manufacturer: element.manufacturer.value,
            quantity: element.quantity.value,
            sum: element.sum.value
        })
    })
    return tableContent
}

function* TableContentWorker(action: TableContentActionType) {
    try {
        yield put(undersupplyActions.loading(true))
        const response = yield api.fetch(UNDERSUPPLY_TABLE_CONTENT, [action.payload.supplierCode, action.payload.orderStatus])
        yield put(undersupplyActions.loadTableContent(getTableContent(response.data)))
        yield put(undersupplyActions.loading(false))
    } catch (e) {
        yield put(undersupplyActions.loading(false))
        alert(`Error: ${e.message}`)
    }
}

function* ReasonsWorker() {
    try {
        const response = yield api.fetch(UNDERSUPPLY_REASONS)
        yield put(undersupplyActions.loadReasons(response.data))
    } catch (e) {
        alert(`Error: ${e.message}`)
    }
}

function* CurrentSupplierWorker(action: SetCurrentSupplierActionType) {
    try {
        yield put(undersupplyActions.setCurrentSupplier(action.payload))
    } catch (e) {
        alert(`Error: ${e.message}`)
    }
}

function* StatusWorker(action: SetStatusActionType) {
    try {
        yield put(undersupplyActions.setStatus(action.payload))
    } catch (e) {
        alert(`Error: ${e.message}`)
    }
}

export default function* watchUndersupply() {
    yield takeLatest(UNDERSUPPLY_ACTIONS.GET_TABLE_CONTENT, TableContentWorker)
    yield takeLatest(UNDERSUPPLY_ACTIONS.GET_REASONS, ReasonsWorker)
    yield takeLatest(UNDERSUPPLY_ACTIONS.CHANGE_CURRENT_SUPPLIER, CurrentSupplierWorker)
    yield takeLatest(UNDERSUPPLY_ACTIONS.CHANGE_STATUS, StatusWorker)
}



