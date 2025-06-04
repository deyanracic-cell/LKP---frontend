/* eslint-disable */

import { call, put, select, takeLatest } from "redux-saga/effects"
import { commonActions, CommonActionsType, COMMON_ACTIONS } from "redux/actions"
import api from "modules/api"
import {
    COMMON_STORES,
    COMMON_SEGMENTS,
    AVAILABLE_STORES,
    AVAILABLE_PRODUCERS,
    AVAILABLE_TEMP_MODES,
    AVAILABLE_WARES_GROUPS,
    INSTRUCTION,
} from "modules/endpoints"
import {
    ResponseStoresType,
    ResponseSegmentsType,
    IAvailableStores,
    ISupplier,
    IValue,
    IInstructionApi,
    IInstruction,
    ICommon,
    IOptions,
} from "types"
import { openNotification } from "modules/common"
import { IRootState } from "redux/reducers/state"
import { Services } from "base/router"
const getCommon = (state: IRootState): ICommon => state.common

const getAvailableStores = (payload: ISupplier) => {
    return api.fetch(AVAILABLE_STORES, { supplierCode: payload.id })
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

const getAvailableCitiesContent = (data: IAvailableStores[]) => {
    let tableContent: IValue[] = []
    if (data.length > 0) {
        tableContent = data.reduce(
            (acc, element: IAvailableStores) => {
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
    return tableContent.sort((a: IValue, b: IValue) =>
        a.value.localeCompare(b.value)
    )
}

const getAvailableFormatsContent = (data: IAvailableStores[]) => {
    let tableContent: IValue[] = []
    if (data.length > 0) {
        tableContent = data.reduce(
            (acc, element: IAvailableStores) => {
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

    return tableContent.sort((a: IValue, b: IValue) =>
        a.value.localeCompare(b.value)
    )
}

function* StoresWorker(action: CommonActionsType) {
    try {
        const response: ResponseStoresType = yield api.fetch(COMMON_STORES)
        yield put(commonActions.loadStores(response.data))
    } catch (e: any) {
        openNotification("error", "Ошибка", `${e.message}`)
    }
}

function* SegmentsWorker(action: CommonActionsType) {
    try {
        const response: ResponseSegmentsType = yield api.fetch(COMMON_SEGMENTS)
        // const data: ResponseSegmentsType =  yield select(newApi.endpoints.getSegments.initiate)
        // console.log('')
        // const data: ResponseSegmentsType =  yield baseQuery(
        //     {
        //       url: '/comm/core/segments',
        //       method: "GET",
        //     }, newApi.endpoints.getSegments.initiate, {})
        yield put(commonActions.loadSegments(response.data))
    } catch (e: any) {
        openNotification("error", "Ошибка", `${e.message}`)
    }
}

function* GetFilterStores(action: CommonActionsType) {
    try {
        const store: ICommon = yield select(getCommon)
        let formats = action.payload.formats
        let cities = action.payload.cities
        let tableContent: IAvailableStores[] = []
        tableContent = store.availableStores.filter(
            (element: IAvailableStores) =>
                (cities === false ||
                    cities?.length === 0 ||
                    cities.includes(element.city.id)) &&
                (formats === false ||
                    formats?.length === 0 ||
                    formats.includes(element.format.id))
        )
        yield put(commonActions.loadFilterStores(tableContent))
    } catch (error) {
        openNotification(
            "error",
            "Ошибка при фильтрации списка магазинов",
            "" + error
        )
    }
}

function* GetAvailableStores(action: CommonActionsType) {
    try {
        yield put(commonActions.loadingAvailableStores(true))
        const { resultCode, messages, data } = yield call(
            getAvailableStores as any,
            action.payload
        )
        if (resultCode === 1) {
            openNotification(
                "error",
                "Ошибка при загрузке доступных магазинов",
                messages[0]
            )
            yield put(commonActions.loadingAvailableStores(false))
            return
        }
        yield put(commonActions.loadAvailableStores(data))
        yield put(
            commonActions.loadAvailableCities(getAvailableCitiesContent(data))
        )
        yield put(
            commonActions.loadAvailableFormats(getAvailableFormatsContent(data))
        )
        yield put(commonActions.loadFilterStores(data))
        yield put(commonActions.loadCheckStores(data))
        yield put(commonActions.loadingAvailableStores(false))
    } catch (error) {
        openNotification("error", "Ошибка", `${error}`)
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
                "error",
                "Ошибка при загрузке доступных производителей",
                messages[0]
            )
            return
        }
        yield put(
            commonActions.loadAvailableProducers(
                data.map(
                    (i: IValue) =>
                        ({
                            id: i.id,
                            value: i.value,
                            disabled: false,
                        }) as IOptions
                )
            )
        )
    } catch (error) {
        openNotification("error", "Ошибка", `${error}`)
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
                "error",
                "Ошибка при загрузке доступных температурных режимов",
                messages[0]
            )
            return
        }
        yield put(
            commonActions.loadAvailableTempModes(
                data.map(
                    (i: IValue) =>
                        ({
                            id: i.id,
                            value: i.value,
                            disabled: false,
                        }) as IOptions
                )
            )
        )
    } catch (error) {
        openNotification("error", "Ошибка", `${error}`)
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
                "error",
                "Ошибка при загрузке доступных товарных групп",
                messages[0]
            )
            return
        }
        yield put(
            commonActions.loadAvailableWaresGroups(
                data.map(
                    (i: IValue) =>
                        ({
                            id: i.id,
                            value: i.value,
                            disabled: false,
                        }) as IOptions
                )
            )
        )
    } catch (error) {
        openNotification("error", "Ошибка", `${error}`)
    }
}

const getInstructions = () => {
    return api.fetch(INSTRUCTION, {})
}
const findPath = (listInstruction: IInstructionApi[], router: string) => {
    const i = listInstruction.find((e: IInstructionApi) => e.router === router)
    return i ? i.path : null
}

function* GetInstructions(action: CommonActionsType) {
    const { resultCode, messages, data } = yield call(getInstructions as any)
    if (resultCode === 1) {
        openNotification(
            "error",
            "Ошибка при получении инструкций ",
            messages[0]
        )
        return
    }
    const listInstruction = data as IInstructionApi[]
    const obginstructionStore = {
        undersupply: findPath(listInstruction, Services.supplierUndersupply),
        scheduleDelivery: findPath(listInstruction, Services.scheduleDelivery),
        invoice: findPath(listInstruction, Services.invoice),
        penaltyregistry: findPath(listInstruction, Services.penaltyregistry),
        undersupplyReport: findPath(
            listInstruction,
            Services.undersupplyReport
        ),
        priceChange: findPath(listInstruction, Services.priceChange),
        outsourcing: findPath(listInstruction, Services.outsourcing),
        priceList: findPath(listInstruction, "priceList"), // получаем ссылку на прайс лист и далее запишем в state
    }
    yield put(
        commonActions.loadInstructions(obginstructionStore as IInstruction)
    )
}

export default function* watchCommon() {
    yield takeLatest(COMMON_ACTIONS.GET_STORES, StoresWorker)
    yield takeLatest(COMMON_ACTIONS.GET_SEGMENTS, SegmentsWorker)
    yield takeLatest(COMMON_ACTIONS.FILTER_STORES, GetFilterStores)
    yield takeLatest(COMMON_ACTIONS.AVAILABLE_STORES, GetAvailableStores)
    yield takeLatest(COMMON_ACTIONS.AVAILABLE_PRODUCERS, GetAvailableProducers)
    yield takeLatest(
        COMMON_ACTIONS.AVAILABLE_WARES_GROUPS,
        GetAvailableWaresGroups
    )
    yield takeLatest(COMMON_ACTIONS.AVAILABLE_TEMP_MODES, GetAvailableTempModes)
    yield takeLatest(COMMON_ACTIONS.GET_INSTRUCTIONS, GetInstructions)
}
