import { call, put, takeLatest, select} from 'redux-saga/effects'
import { scheduleDeliveryActions, SCHEDULE_DELIVERY_ACTIONS, ScheduleDeliveryActionsType } from 'redux/actions'
import api from 'modules/api'
import {ISupplier,
    IAvailableShops,
    IValue
} from 'types'
import { message } from 'antd'
import { IRootState } from 'redux/reducers/state'
import { AVAILABLE_PRODUCERS, AVAILABLE_SHOPS, AVAILABLE_TEMP_MODES, AVAILABLE_WARES_GROUPS } from 'modules/endpoints'
import { openNotification } from 'modules/common'

const getSchedule = (state: IRootState) => state.schedule;

const getAvailableShops = (payload: ISupplier) => {
    return api.fetch(AVAILABLE_SHOPS, [payload.id])
}

const getAvailableProducers = (payload: ISupplier) => {
    return api.fetch(AVAILABLE_PRODUCERS, [payload.id])
}

const getAvailableTempModes = (payload: ISupplier) => {
    return api.fetch(AVAILABLE_TEMP_MODES, [payload.id])
}

const getAvailableWaresGroups = (payload: ISupplier) => {
    return api.fetch(AVAILABLE_WARES_GROUPS, [payload.id])
}

const getAvailableCitiesContent = (data: IAvailableShops[]) => {
    let tableContent: IValue[] = []
    if (data.length > 0){
      tableContent = data.reduce((acc, element: IAvailableShops) => {    
          //@ts-ignore
          if (acc.map[element.city.id]) // если данный город уже был
            return acc; // ничего не делаем, возвращаем уже собранное    
          //@ts-ignore
          acc.map[element.city.id] = true; // помечаем город, как обработанный
          //@ts-ignore        
          acc.cities.push(element.city); // добавляем объект в массив городов
          return acc; // возвращаем собранное
        }, {
          map: {}, // здесь будут отмечаться обработанные города
          cities: [] // здесь конечный массив уникальных городов
        })
        .cities; // получаем конечный массив
    }
    return tableContent
}


const getAvailableFormatsContent = (data: IAvailableShops[]) => {
    let tableContent: IValue[] = []
    if (data.length > 0){
      tableContent = data.reduce((acc, element: IAvailableShops) => {    
          //@ts-ignore
          if (acc.map[element.format.id]) // если данный город уже был
            return acc; // ничего не делаем, возвращаем уже собранное    
          //@ts-ignore
          acc.map[element.format.id] = true; // помечаем город, как обработанный
          //@ts-ignore        
          acc.formats.push(element.format); // добавляем объект в массив городов
          return acc; // возвращаем собранное
        }, {
          map: {}, // здесь будут отмечаться обработанные города
          formats: [] // здесь конечный массив уникальных городов
        })
        .formats; // получаем конечный массив
    }

    return tableContent
}


function* GetAvailableShops(action: ScheduleDeliveryActionsType) {
    try {    
        const { resultCode, messages, data } = yield call(getAvailableShops as any, action.payload)        
        if (resultCode === 1) {
            openNotification('error', 'Ошибка при загрузке доступных магазинов', messages[0])
            return
        }
        yield put(scheduleDeliveryActions.loadAvailableShops((data)))
        yield put(scheduleDeliveryActions.loadAvailableCities(getAvailableCitiesContent(data)))
        yield put(scheduleDeliveryActions.loadAvailableFormats(getAvailableFormatsContent(data)))
        yield put(scheduleDeliveryActions.loadFilterShops((data)))
        yield put(scheduleDeliveryActions.loadCheckShops((data)))
    } catch (error) {
        openNotification('error', 'Ошибка', `${error}`)
    }
}


function* GetAvailableProducers(action: ScheduleDeliveryActionsType) {
    try {    
        const { resultCode, messages, data } = yield call(getAvailableProducers as any, action.payload)        
        if (resultCode === 1) {
            openNotification('error', 'Ошибка при загрузке доступных производителей', messages[0])
            return
        }
        yield put(scheduleDeliveryActions.loadAvailableProducers((data)))
    } catch (error) {
        openNotification('error', 'Ошибка', `${error}`)
    }
}


function* GetAvailableTempModes(action: ScheduleDeliveryActionsType) {
    try {    
        const { resultCode, messages, data } = yield call(getAvailableTempModes as any, action.payload)        
        if (resultCode === 1) {
            openNotification('error', 'Ошибка при загрузке доступных температурных режимов', messages[0])
            return
        }
        yield put(scheduleDeliveryActions.loadAvailableTempModes((data)))
    } catch (error) {
        openNotification('error', 'Ошибка', `${error}`)
    }
}

function* GetAvailableWaresGroups(action: ScheduleDeliveryActionsType) {
    try {    
        const { resultCode, messages, data } = yield call(getAvailableWaresGroups as any, action.payload)        
        if (resultCode === 1) {
            openNotification('error', 'Ошибка при загрузке доступных товарных групп', messages[0])
            return
        }
        yield put(scheduleDeliveryActions.loadAvailableWaresGroups((data)))
    } catch (error) {
        openNotification('error', 'Ошибка', `${error}`)
    }
}

function* GetFilterShops(action: ScheduleDeliveryActionsType) {
    try {  
        const store = yield select(getSchedule); 
        let formats = action.payload.formats
        let cities = action.payload.cities
        let tableContent: IAvailableShops[] = []
        tableContent = store.availableShops.filter((element: IAvailableShops) => {    
            if ((cities===false || cities.includes(element.city.id)) && (formats===false || formats.includes(element.format.id))){
              return element;
            } 
        })
        yield put(scheduleDeliveryActions.loadFilterShops((tableContent)))
    } catch (error) {
        openNotification('error', 'Ошибка при фильтрации списка магазинов',''+error)
    }
}

export default function* watchScheduleDelivery() {
    yield takeLatest(SCHEDULE_DELIVERY_ACTIONS.FILTER_SHOPS, GetFilterShops)
    yield takeLatest(SCHEDULE_DELIVERY_ACTIONS.AVAILABLE_SHOPS, GetAvailableShops)
    yield takeLatest(SCHEDULE_DELIVERY_ACTIONS.AVAILABLE_PRODUCERS, GetAvailableProducers)
    yield takeLatest(SCHEDULE_DELIVERY_ACTIONS.AVAILABLE_WARES_GROUPS, GetAvailableWaresGroups)
    yield takeLatest(SCHEDULE_DELIVERY_ACTIONS.AVAILABLE_TEMP_MODES, GetAvailableTempModes)
}
