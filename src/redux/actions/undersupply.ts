/* eslint-disable */

import { InferActionsTypes } from "redux/store"
import { StatusType, PeriodTypeUndersupply } from "types"

export enum UNDERSUPPLY_ACTIONS {
    CHANGE_STATUS = "LKP/UNDERSUPPLY/CHANGE_STATUS",
    SET_STATUS = "LKP/UNDERSUPPLY/SET_STATUS",
    CHANGE_PERIOD = "LKP/UNDERSUPPLY/CHANGE_PERIOD",
    SET_PERIOD = "LKP/UNDERSUPPLY/SET_PERIOD",
    LOADING = "LKP/UNDERSUPPLY/LOADING",
}

export const undersupplyActions = {
    setStatus: (payload: StatusType) =>
        ({
            type: UNDERSUPPLY_ACTIONS.SET_STATUS,
            payload,
        }) as const,
    setPeriod: (payload: PeriodTypeUndersupply) =>
        ({
            type: UNDERSUPPLY_ACTIONS.SET_PERIOD,
            payload,
        }) as const,
    loading: (payload: boolean) =>
        ({
            type: UNDERSUPPLY_ACTIONS.LOADING,
            payload,
        }) as const,
}

export type UndersupplyActionsType = InferActionsTypes<
    typeof undersupplyActions
>
