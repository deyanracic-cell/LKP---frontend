import { InferActionsTypes } from 'redux/store'
import {
    PeriodType, AvailableShops, ISupplier
} from 'types'

export enum SCHEDULE_DELIVERY_ACTIONS {
    CHANGE_PERIOD = 'LKP/SCHEDULE_DELIVERY/CHANGE_PERIOD',
    SET_PERIOD = 'LKP/SCHEDULE_DELIVERY/SET_PERIOD',
    AVAILABLE_SHOPS = 'LKP/SCHEDULE_DELIVERY/AVAILABLE_SHOPS',
    LOAD_AVAILABLE_SHOPS = 'LKP/SCHEDULE_DELIVERY/LOAD_AVAILABLE_SHOPS',
}

export const scheduleDeliveryActions = {
    changePeriod: (payload: PeriodType) =>
        ({
            type: SCHEDULE_DELIVERY_ACTIONS.CHANGE_PERIOD,
            payload,
        } as const),
    setPeriod: (payload: PeriodType) =>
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
}

export type ScheduleDeliveryActionsType = InferActionsTypes<
    typeof scheduleDeliveryActions
>
