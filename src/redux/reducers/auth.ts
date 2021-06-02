import { IAuth } from "types"
import { AuthActionsType, AUTH_ACTIONS } from "redux/actions"

export const authInitialState : IAuth  = {
    access_token: null as string | null,
    refresh_token: null as string | null,
    expires_in: 0 as number,
    tokenIsRefresh: false
}

export type InitialStateType = typeof authInitialState;

export const authReducer = (state = authInitialState, action: AuthActionsType): InitialStateType => {
    switch (action.type) {
        case AUTH_ACTIONS.SET_AUTH:
            return {
                ...state,
                ...action.payload
            }
        case AUTH_ACTIONS.TOKEN_IS_REFRESH:
            return {
                ...state,
                tokenIsRefresh: action.payload
            }
        default:
            return state
    }
}