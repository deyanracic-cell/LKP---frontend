import { InferActionsTypes } from 'redux/store'
import { IUser } from 'types'

export enum USER_ACTIONS {
    SET_USER = 'LKP/AUTH/SET_USER'
}

export const userActions = {
    setUser: (payload: IUser) => ({
       type: USER_ACTIONS.SET_USER,
       payload
   } as const)
}

export type UserActionsType = InferActionsTypes<typeof userActions>