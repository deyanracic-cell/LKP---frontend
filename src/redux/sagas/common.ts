import { call, put, select, takeLatest } from 'redux-saga/effects'
import { commonActions, CommonActionsType, COMMON_ACTIONS } from 'redux/actions'
import api from 'modules/api'
import {
    COMMON_SHOPS,
    COMMON_SEGMENTS,
    AVAILABLE_SHOPS,
    AVAILABLE_PRODUCERS,
    AVAILABLE_TEMP_MODES,
    AVAILABLE_WARES_GROUPS,
} from 'modules/endpoints'
import {
    ResponseShopsType,
    ResponseSegmentsType,
    IAvailableShops,
    ISupplier,
    IValue,
} from 'types'
import { openNotification } from 'modules/common'
import { IRootState } from 'redux/reducers/state'
const getCommon = (state: IRootState) => state.common

const getAvailableShops = (payload: ISupplier) => {
    return api.fetch(AVAILABLE_SHOPS, { supplierCode: payload.id })
}

const getAvailableProducers = (payload: ISupplier) => {
    return api.fetch(AVAILABLE_PRODUCERS, { supplierCode: payload.id })
}

const getAvailableTempModes = (payload: ISupplier) => {
    return api.fetch(AVAILABLE_TEMP_MODES, { supplierCode: payload.id })
}

const getAvailableWaresGroups = (payload: ISupplier) => {
    return api.fetch(AVAILABLE_WARES_GROUPS, { supplierCode: payload.id })
}

const getAvailableCitiesContent = (data: IAvailableShops[]) => {
    let tableContent: IValue[] = []
    if (data.length > 0) {
        tableContent = data.reduce(
            (acc, element: IAvailableShops) => {
                //@ts-ignore
                if (acc.map[element.city.id])
                    // если данный город уже был
                    return acc // ничего не делаем, возвращаем уже собранное
                //@ts-ignore
                acc.map[element.city.id] = true // помечаем город, как обработанный
                //@ts-ignore
                acc.cities.push(element.city) // добавляем объект в массив городов
                return acc // возвращаем собранное
            },
            {
                map: {}, // здесь будут отмечаться обработанные города
                cities: [], // здесь конечный массив уникальных городов
            }
        ).cities // получаем конечный массив
    }
    return tableContent
}

const getAvailableFormatsContent = (data: IAvailableShops[]) => {
    let tableContent: IValue[] = []
    if (data.length > 0) {
        tableContent = data.reduce(
            (acc, element: IAvailableShops) => {
                //@ts-ignore
                if (acc.map[element.format.id])
                    // если данный город уже был
                    return acc // ничего не делаем, возвращаем уже собранное
                //@ts-ignore
                acc.map[element.format.id] = true // помечаем город, как обработанный
                //@ts-ignore
                acc.formats.push(element.format) // добавляем объект в массив городов
                return acc // возвращаем собранное
            },
            {
                map: {}, // здесь будут отмечаться обработанные города
                formats: [], // здесь конечный массив уникальных городов
            }
        ).formats // получаем конечный массив
    }

    return tableContent
}

function* ShopsWorker(action: CommonActionsType) {
    try {
        const response: ResponseShopsType = yield api.fetch(COMMON_SHOPS)
        yield put(commonActions.loadShops(response.data))
    } catch (e: any) {
        openNotification('error', 'Ошибка', `${e.message}`)
    }
}

function* SegmentsWorker(action: CommonActionsType) {
    try {
        const response: ResponseSegmentsType = yield api.fetch(COMMON_SEGMENTS)
        yield put(commonActions.loadSegments(response.data))
    } catch (e: any) {
        openNotification('error', 'Ошибка', `${e.message}`)
    }
}

function* GetFilterShops(action: CommonActionsType) {
    try {
        // @ts-ignore
        const store = yield select(getCommon)
        let formats = action.payload.formats
        let cities = action.payload.cities
        let tableContent: IAvailableShops[] = []
        tableContent = store.availableShops.filter(
            (element: IAvailableShops) =>
                (cities === false || cities.includes(element.city.id)) &&
                (formats === false || formats.includes(element.format.id))
        )
        yield put(commonActions.loadFilterShops(tableContent))
    } catch (error) {
        openNotification(
            'error',
            'Ошибка при фильтрации списка магазинов',
            '' + error
        )
    }
}

function* GetAvailableShops(action: CommonActionsType) {
    try {
        const { resultCode, messages, data } = yield call(
            getAvailableShops as any,
            action.payload
        )
        if (resultCode === 1) {
            openNotification(
                'error',
                'Ошибка при загрузке доступных магазинов',
                messages[0]
            )
            return
        }
        yield put(commonActions.loadAvailableShops(data))
        yield put(
            commonActions.loadAvailableCities(getAvailableCitiesContent(data))
        )
        yield put(
            commonActions.loadAvailableFormats(getAvailableFormatsContent(data))
        )
        yield put(commonActions.loadFilterShops(data))
        yield put(commonActions.loadCheckShops(data))
    } catch (error) {
        openNotification('error', 'Ошибка', `${error}`)
    }
}

function* GetAvailableProducers(action: CommonActionsType) {
    try {
        const { resultCode, messages, data } = yield call(
            getAvailableProducers as any,
            action.payload
        )
        if (resultCode === 1) {
            openNotification(
                'error',
                'Ошибка при загрузке доступных производителей',
                messages[0]
            )
            return
        }
        yield put(commonActions.loadAvailableProducers(data))
    } catch (error) {
        openNotification('error', 'Ошибка', `${error}`)
    }
}

function* GetAvailableTempModes(action: CommonActionsType) {
    try {
        const { resultCode, messages, data } = yield call(
            getAvailableTempModes as any,
            action.payload
        )
        if (resultCode === 1) {
            openNotification(
                'error',
                'Ошибка при загрузке доступных температурных режимов',
                messages[0]
            )
            return
        }
        yield put(commonActions.loadAvailableTempModes(data))
    } catch (error) {
        openNotification('error', 'Ошибка', `${error}`)
    }
}

function* GetAvailableWaresGroups(action: CommonActionsType) {
    try {
        const { resultCode, messages, data } = yield call(
            getAvailableWaresGroups as any,
            action.payload
        )
        if (resultCode === 1) {
            openNotification(
                'error',
                'Ошибка при загрузке доступных товарных групп',
                messages[0]
            )
            return
        }
        yield put(commonActions.loadAvailableWaresGroups(data))
    } catch (error) {
        openNotification('error', 'Ошибка', `${error}`)
    }
}

export default function* watchCommon() {
    yield takeLatest(COMMON_ACTIONS.GET_SHOPS, ShopsWorker)
    yield takeLatest(COMMON_ACTIONS.GET_SEGMENTS, SegmentsWorker)
    yield takeLatest(COMMON_ACTIONS.FILTER_SHOPS, GetFilterShops)
    yield takeLatest(COMMON_ACTIONS.AVAILABLE_SHOPS, GetAvailableShops)
    yield takeLatest(COMMON_ACTIONS.AVAILABLE_PRODUCERS, GetAvailableProducers)
    yield takeLatest(
        COMMON_ACTIONS.AVAILABLE_WARES_GROUPS,
        GetAvailableWaresGroups
    )
    yield takeLatest(COMMON_ACTIONS.AVAILABLE_TEMP_MODES, GetAvailableTempModes)
}
