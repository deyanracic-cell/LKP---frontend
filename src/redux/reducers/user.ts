import { IUser } from 'types'
import { UserActionsType, USER_ACTIONS } from 'redux/actions'

const initialState: IUser = {
    login: null as string | null,
    email: null as string | null,
    avatar: null as string | null,
    name: null as string | null,
    roles: [] as string[],
    not_use_phone: null as boolean | null,
    phone: null as string | null,
    suppliers: [],
    current_supplier: {
        id: '',
        value: '',
    },
    sms_was_send: null as boolean | null,
    unauth:  {
        login: '',
        not_use_phone: null,
        phone: '',
        sms_was_send: null as boolean | null,
        show_password: null as boolean | null,
        show_phone: null as boolean | null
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
        case USER_ACTIONS.SMS_WAS_SEND:
            return {
                ...state,
                unauth: 
                    {
                        ...state.unauth,
                        sms_was_send: action.payload
                    }
            }
        case USER_ACTIONS.SET_UNAUTH_USER_PHONE:
            return {
                ...state,
                unauth: 
                    {
                        ...state.unauth,
                        phone: action.payload
                    }
            }
        case USER_ACTIONS.SET_UNAUTH_USER:
            return {
                ...state,
                unauth: action.payload
            }
        case USER_ACTIONS.SHOW_PASSWORD:
            return {
                ...state,
                unauth: 
                    {
                        ...state.unauth,
                        show_password: action.payload
                    }
            }
        case USER_ACTIONS.SHOW_PHONE:
            return {
                ...state,
                unauth: 
                    {
                        ...state.unauth,
                        show_phone: action.payload
                    }
            }
        default:
            return state
    }
}
