import { put, takeLatest } from 'redux-saga/effects'
import { undersupplyActions, UNDERSUPPLY_ACTIONS } from 'redux/actions'
import api from 'modules/api'
import {
    UNDERSUPPLY_TABLE_CONTENT,
    UNDERSUPPLY_REASONS,
} from 'modules/endpoints'
import {
    SetStatusActionType,
    TableContentActionType,
    UndersupplyTableContentType,
    UndersupplyTableContentApiType,
    SetPeriodActionType,
} from 'types'
import { uuidv4 } from 'modules/undersupply'
import { message } from 'antd'
import moment from 'moment'
import { openNotification } from 'modules/common'

const getTableContent = (data: UndersupplyTableContentApiType[]) => {
    let tableContent: UndersupplyTableContentType[] = []
    data.forEach((element: UndersupplyTableContentApiType) => {
        tableContent.push({
            key: uuidv4(),
            orderDate: element.supplierOrder.value,
            orderNumber: element.supplierOrder.id,
            shop: element.shop.value,
            ttnNumber: element.numberTTN,
            receiptDatePlan: moment(element.receiptDate, moment.ISO_8601).format('DD.MM.YYYY'),
            receiptDateFact: element.documentDate,
            name: element.nomenclature.value,
            code: element.nomenclature.id,
            manufacturer: element.manufacturer.value,
            quantity: element.quantity,
            sum: element.sum,
        })
    })
    return tableContent
}

function* TableContentWorker(action: TableContentActionType) {
    try {
        yield put(undersupplyActions.loading(true))
        const response = yield api.fetch(UNDERSUPPLY_TABLE_CONTENT, [
            action.payload.supplierCode,
            action.payload.orderStatus,
            action.payload.startDate,
            action.payload.endDate,
        ])
        yield put(
            undersupplyActions.loadTableContent(getTableContent(response.data))
        )
        yield put(undersupplyActions.loading(false))
    } catch (e) {
        yield put(undersupplyActions.loading(false))
        openNotification('error', 'Ошибка', `${e.message}`)
    }
}

function* ReasonsWorker() {
    try {
        const response = yield api.fetch(UNDERSUPPLY_REASONS)
        yield put(undersupplyActions.loadReasons(response.data))
    } catch (e) {
        openNotification('error', 'Ошибка', `${e.message}`)
    }
}

// function* CurrentSupplierWorker(action: SetCurrentSupplierActionType) {
//     try {
//         yield put(undersupplyActions.setCurrentSupplier(action.payload))
//     } catch (e) {
//         message.error(`Error: ${e.message}`)
//     }
// }

function* StatusWorker(action: SetStatusActionType) {
    try {
        yield put(undersupplyActions.setStatus(action.payload))
    } catch (e) {
        openNotification('error', 'Ошибка', `${e.message}`)
    }
}

function* PeriodWorker(action: SetPeriodActionType) {
    try {
        yield put(undersupplyActions.setPeriod(action.payload))
    } catch (e) {
        openNotification('error', 'Ошибка', `${e.message}`)
    }
}

export default function* watchUndersupply() {
    yield takeLatest(UNDERSUPPLY_ACTIONS.GET_TABLE_CONTENT, TableContentWorker)
    yield takeLatest(UNDERSUPPLY_ACTIONS.GET_REASONS, ReasonsWorker)
    // yield takeLatest(
    //     UNDERSUPPLY_ACTIONS.CHANGE_CURRENT_SUPPLIER,
    //     CurrentSupplierWorker
    // )
    yield takeLatest(UNDERSUPPLY_ACTIONS.CHANGE_STATUS, StatusWorker)
    yield takeLatest(UNDERSUPPLY_ACTIONS.CHANGE_PERIOD, PeriodWorker)
}
