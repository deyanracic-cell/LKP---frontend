import { InferActionsTypes } from 'redux/store'
import {IValue } from 'types'

export enum PRICE_CHANGE_ACTIONS {
    SET_WARES_GROUP = 'LKP/PRICE_CHANGE/SET_WARES_GROUP',
    LOADING = 'LKP/PRICE_CHANGE/LOADING',
    SET_WARESGROUP_DISABLED = 'LKP/PRICE_CHANGE/SET_WARESGROUP_DISABLED',
}

export const priceChangeActions = {
    setWaresGroup: (payload: IValue) =>
        ({
            type: PRICE_CHANGE_ACTIONS.SET_WARES_GROUP,
            payload,
        } as const),
    loading: (payload: boolean) =>
        ({
            type: PRICE_CHANGE_ACTIONS.LOADING,
            payload,
        } as const),
    setWaresGroupDisabled: (payload: boolean) =>
        ({
            type: PRICE_CHANGE_ACTIONS.SET_WARESGROUP_DISABLED,
            payload,
        } as const),
}

export type PriceChangeActionsType = InferActionsTypes<
    typeof priceChangeActions
>
