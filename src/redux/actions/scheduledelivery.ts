import { InferActionsTypes } from 'redux/store'
import {
    IPeriodSchedule, IScheduleInitialModalContent
} from 'types'

export enum SCHEDULE_DELIVERY_ACTIONS {
    SET_PERIOD = 'LKP/SCHEDULE_DELIVERY/SET_PERIOD',
    LOADING = 'LKP/SCHEDULE_DELIVERY/LOADING',
    SET_INITIAL_MODAL_VALUE = 'LKP/SCHEDULE_DELIVERY/SET_INITIAL_MODAL_VALUE',
    SET_NEW_MODAL_VALUE = 'LKP/SCHEDULE_DELIVERY/SET_NEW_MODAL_VALUE',
}

export const scheduleDeliveryActions = {
    setPeriod: (payload: IPeriodSchedule) =>
        ({
            type: SCHEDULE_DELIVERY_ACTIONS.SET_PERIOD,
            payload,
        } as const),
    loading: (payload: boolean) =>
        ({
            type: SCHEDULE_DELIVERY_ACTIONS.LOADING,
            payload,
        } as const),
    setInitialModalValue: (payload: null | IScheduleInitialModalContent) =>
        ({
            type: SCHEDULE_DELIVERY_ACTIONS.SET_INITIAL_MODAL_VALUE,
            payload,
        } as const),
    setNewModalValue: (payload: null | IScheduleInitialModalContent) =>
        ({
            type: SCHEDULE_DELIVERY_ACTIONS.SET_NEW_MODAL_VALUE,
            payload,
        } as const),
}

export type ScheduleDeliveryActionsType = InferActionsTypes<
    typeof scheduleDeliveryActions
>
