import { IHome } from "types"
import { HomeActionsType, HOME_ACTIONS } from "redux/actions"

const initialState: IHome = {
    Test: '',
    Comment: '',
    Result: '',
    Result2: '',
};

export type InitialStateType = typeof initialState;
export const homeReducer = (state = initialState, action: HomeActionsType): InitialStateType => {
    switch (action.type) {
        case HOME_ACTIONS.SET_HOME:
            return {
                ...state,
                ...action.payload
            }
        case HOME_ACTIONS.SET_RESULT:
            return {
                ...state,
                Result: action.payload,
            }
        default:
            return state;
    }
}