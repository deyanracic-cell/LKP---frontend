/* eslint-disable */

import { InferActionsTypes } from "redux/store"
import { IValue } from "types"

export enum PRICE_CHANGE_ACTIONS {
    SET_WARES_GROUP = "LKP/PRICE_CHANGE/SET_WARES_GROUP",
    LOADING = "LKP/PRICE_CHANGE/LOADING",
    SET_WARESGROUP_DISABLED = "LKP/PRICE_CHANGE/SET_WARESGROUP_DISABLED",
    SET_VIEW_APPLICATION_ADD = "LKP/PRICE_CHANGE/SET_VIEW_APPLICATION_ADD",
    SET_RE_LOAD_APPLICATIONS = "LKP/PRICE_CHANGE/SET_RE_LOAD_APPLICATIONS",
    SET_RE_LOAD_WARESGROUPS = "LKP/PRICE_CHANGE/SET_RE_LOAD_WARESGROUPS",
    SET_EDIT_APPLICATION_ID = "LKP/PRICE_CHANGE/SET_EDIT_APPLICATION_ID",
    LOADING_APPLICATION_MODAL = "LKP/PRICE_CHANGE/LOADING_APPLICATION_MODAL",
    SET_EXPANDED_ROW_KEYS = "LKP/PRICE_CHANGE/SET_EXPANDED_ROW_KEYS",
}

export const priceChangeActions = {
    setWaresGroup: (payload: IValue) =>
        ({
            type: PRICE_CHANGE_ACTIONS.SET_WARES_GROUP,
            payload,
        }) as const,
    loading: (payload: boolean) =>
        ({
            type: PRICE_CHANGE_ACTIONS.LOADING,
            payload,
        }) as const,
    loadingApplicationModal: (payload: boolean) =>
        ({
            type: PRICE_CHANGE_ACTIONS.LOADING_APPLICATION_MODAL,
            payload,
        }) as const,
    setWaresGroupDisabled: (payload: boolean) =>
        ({
            type: PRICE_CHANGE_ACTIONS.SET_WARESGROUP_DISABLED,
            payload,
        }) as const,
    setViewApplicationAdd: (payload: boolean) =>
        ({
            type: PRICE_CHANGE_ACTIONS.SET_VIEW_APPLICATION_ADD,
            payload,
        }) as const,
    reLoadApplications: (payload: boolean) =>
        ({
            type: PRICE_CHANGE_ACTIONS.SET_RE_LOAD_APPLICATIONS,
            payload,
        }) as const,
    reLoadWaresgroups: (payload: boolean) =>
        ({
            type: PRICE_CHANGE_ACTIONS.SET_RE_LOAD_WARESGROUPS,
            payload,
        }) as const,
    setEditApplicationID: (payload: string[]) =>
        ({
            type: PRICE_CHANGE_ACTIONS.SET_EDIT_APPLICATION_ID,
            payload,
        }) as const,
    setExpandedRowKeys: (payload: string[]) =>
        ({
            type: PRICE_CHANGE_ACTIONS.SET_EXPANDED_ROW_KEYS,
            payload,
        }) as const,
}

export type PriceChangeActionsType = InferActionsTypes<
    typeof priceChangeActions
>
