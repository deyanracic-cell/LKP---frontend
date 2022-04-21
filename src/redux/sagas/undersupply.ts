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
    IUndersupplyTableContent,
    IUndersupplyTableContentApi,
    IUndersupplyTableItemApi,
    SetPeriodActionType,
} from 'types'
import { uuidv4 } from 'modules/undersupply'
import moment from 'moment'
import { openNotification } from 'modules/common'

const getTableContent = (data: IUndersupplyTableContentApi) => {
    let tableContent: IUndersupplyTableContent = {
        orders: [],
        totalCount: data.totalCount,
    }
    data.orders.forEach((element: IUndersupplyTableItemApi) => {
        tableContent.orders.push({
            key: uuidv4(),
            orderDate: element.supplierOrder.value,
            orderNumber: element.supplierOrder.id,
            shop: element.shop.value,
            ttnNumber: element.numberTTN,
            receiptDatePlan: moment(
                element.receiptDate,
                moment.ISO_8601
            ).format('DD.MM.YYYY'),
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
        const query = {
            ...(action.payload.limit
                ? { limit: action.payload.limit }
                : {}),
            ...(action.payload.offset
                ? { offset: action.payload.offset }
                : {}),
            ...(action.payload.sort
                ? { sort: action.payload.sort }
                : {}),
            ...(action.payload.stores
                ? { stores: action.payload.stores }
                : {}),
            ...(action.payload.orderNumber
                ? { orderNumber: action.payload.orderNumber }
                : {}),
            ...(action.payload.ttnNumber
                ? { ttnNumber: action.payload.ttnNumber }
                : {}),
            ...(action.payload.code
                ? { code: action.payload.code }
                : {}),
            ...(action.payload.name
                ? { name: action.payload.name }
                : {}),
            ...(action.payload.manufacturer
                ? { manufacturer: action.payload.manufacturer }
                : {}),
            }
        const response = yield api.fetch(UNDERSUPPLY_TABLE_CONTENT,{ 
            supplierCode: action.payload.supplierCode,
            orderStatus: action.payload.orderStatus,
            dateFrom: action.payload.startDate,
            dateTo: action.payload.endDate,
        },undefined,query
        )
               
        if (response.resultCode === 1) {
            openNotification('error', 'Ошибка при загрузке данных',response.messages[0])
            yield put(undersupplyActions.loading(false))
            return
        }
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
    yield takeLatest(UNDERSUPPLY_ACTIONS.CHANGE_STATUS, StatusWorker)
    yield takeLatest(UNDERSUPPLY_ACTIONS.CHANGE_PERIOD, PeriodWorker)
}
