import { call, put, takeLatest} from 'redux-saga/effects'
import { scheduleDeliveryActions, SCHEDULE_DELIVERY_ACTIONS, ScheduleDeliveryActionsType } from 'redux/actions'
import api from 'modules/api'
import {ISupplier, PeriodScheduleType, 
    AvailableShops,
    ICity, IFormat
} from 'types'
import { message } from 'antd'
import { AVAILABLE_SHOPS } from 'modules/endpoints'

const getAvailable = (payload: ISupplier) => {
    return api.fetch(AVAILABLE_SHOPS, [payload.id])
}

// function* PeriodWorker(action: ScheduleDeliveryActionsType) {
//     try {
//         yield put(scheduleDeliveryActions.setPeriod(action.payload as PeriodScheduleType))
//     } catch (error) {
//         alert(`Error: ${error}`)
//     }
// }


const getAvailableCitiesContent = (data: AvailableShops[]) => {
    let tableContent: ICity[] = []
    if (data.length > 0){
      tableContent = data.reduce((acc, element: AvailableShops) => {    
          //@ts-ignore
          if (element.city.id === '' || acc.map[element.city.id]) // если данный город уже был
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


const getAvailableFormatsContent = (data: AvailableShops[]) => {
    let tableContent: IFormat[] = []
    if (data.length > 0){
      tableContent = data.reduce((acc, element: AvailableShops) => {    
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
        const { resultCode, messages, data } = yield call(getAvailable as any, action.payload)        
        if (resultCode === 1) {
            message.error('Ошибка при загрузке доступных магазинов: ' + messages[0], 4)
            return
        }
        yield put(scheduleDeliveryActions.loadAvailableShops((data)))
        yield put(scheduleDeliveryActions.loadAvailableCities(getAvailableCitiesContent(data)))
        yield put(scheduleDeliveryActions.loadAvailableFormats(getAvailableFormatsContent(data)))
    } catch (error) {
        alert(`Error: ${error}`)
    }
}

export default function* watchScheduleDelivery() {
    // yield takeLatest(SCHEDULE_DELIVERY_ACTIONS.CHANGE_PERIOD, PeriodWorker)
    yield takeLatest(SCHEDULE_DELIVERY_ACTIONS.AVAILABLE_SHOPS, GetAvailableShops)
}
