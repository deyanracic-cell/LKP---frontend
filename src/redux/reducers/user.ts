import { IUser } from 'types'
import { UserActionsType, USER_ACTIONS } from 'redux/actions'

const initialState: IUser = {
    login: null as string | null,
    email: null as string | null,
    avatar: null as string | null,
    name: null as string | null,
    roles: [] as string[],
    suppliers: [],
    current_supplier: {
        id: '',
        value: '',
    },
}

export interface IMainRouterProps {
    accessToken: string | null
    appInitialized: boolean
    roles: string[]
}

export type InitialStateType = typeof initialState

export const userReducer = (
    state = initialState,
    action: UserActionsType
): InitialStateType => {
    switch (action.type) {
        case USER_ACTIONS.SET_USER:
            return {
                ...state,
                ...action.payload,
            }
        case USER_ACTIONS.SET_CURRENT_SUPPLIER:
            return {
                ...state,
                current_supplier: action.payload,
            }
        case USER_ACTIONS.CLEAR_USER:
            return initialState
        default:
            return state
    }
}
