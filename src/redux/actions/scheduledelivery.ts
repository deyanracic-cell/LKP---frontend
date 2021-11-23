import { InferActionsTypes } from 'redux/store'
import {
    PeriodScheduleType, AvailableShops, ISupplier, ICity, IFormat
} from 'types'

export enum SCHEDULE_DELIVERY_ACTIONS {
    // CHANGE_PERIOD = 'LKP/SCHEDULE_DELIVERY/CHANGE_PERIOD',
    SET_PERIOD = 'LKP/SCHEDULE_DELIVERY/SET_PERIOD',
    AVAILABLE_SHOPS = 'LKP/SCHEDULE_DELIVERY/AVAILABLE_SHOPS',
    LOAD_AVAILABLE_SHOPS = 'LKP/SCHEDULE_DELIVERY/LOAD_AVAILABLE_SHOPS',
    LOAD_FORMATS = 'LKP/SCHEDULE_DELIVERY/LOAD_FORMATS',
    LOAD_CITIES = 'LKP/SCHEDULE_DELIVERY/LOAD_CITIES',
}

export const scheduleDeliveryActions = {
    setPeriod: (payload: PeriodScheduleType) =>
        ({
            type: SCHEDULE_DELIVERY_ACTIONS.SET_PERIOD,
            payload,
        } as const),
    getAvailableShops: (payload: ISupplier) =>
        ({
            type: SCHEDULE_DELIVERY_ACTIONS.AVAILABLE_SHOPS,
            payload,
        } as const),
    loadAvailableShops: (payload: AvailableShops[]) =>
        ({
            type: SCHEDULE_DELIVERY_ACTIONS.LOAD_AVAILABLE_SHOPS,
            payload,
        } as const),
    loadAvailableCities: (payload: ICity[]) =>
        ({
            type: SCHEDULE_DELIVERY_ACTIONS.LOAD_CITIES,
            payload,
        } as const),
    loadAvailableFormats: (payload: IFormat[]) =>
        ({
            type: SCHEDULE_DELIVERY_ACTIONS.LOAD_FORMATS,
            payload,
        } as const),
}

export type ScheduleDeliveryActionsType = InferActionsTypes<
    typeof scheduleDeliveryActions
>
