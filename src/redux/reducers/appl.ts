import { IApp } from "types"
import { AppActionsType, APP_ACTIONS } from "redux/actions"


const initialState: IApp = {
    Initialized: false
};

export type InitialStateType = typeof initialState;
export const appReducer = (state = initialState, action: AppActionsType): InitialStateType => {
    switch (action.type) {
        case APP_ACTIONS.INITIALIZE:
            return {
                ...state,
                Initialized: false
            }
        case APP_ACTIONS.INITIALIZED_SUCCESS:
            return {
                ...state,
                Initialized: true
            }
        default:
            return state;
    }
}