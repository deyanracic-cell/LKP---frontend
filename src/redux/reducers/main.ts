/* eslint-disable */

import { MainActionsType } from "redux/actions"

const initialState = {}

export type InitialStateType = typeof initialState
export const mainReducer = (
    state = initialState,
    action: MainActionsType
): InitialStateType => {
    switch (action.type) {
        default:
            return state
    }
}
