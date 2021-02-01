import { InferActionsTypes } from 'redux/store'
import { IHome } from 'types/home'

export enum HOME_ACTIONS {
    SET_HOME = 'LKP/HOME/SET_HOME',
    SET_RESULT = 'LKP/HOME/SET_RESULT',
    SET_RESULT2 = 'LKP/HOME/SET_RESULT2',
    HOME_TEST2 = 'FETCH_START_HOME/TEST2'
}

export const homeActions = {
   setHome: (payload: IHome) => ({
       type: HOME_ACTIONS.SET_HOME,
       payload
   } as const),
   setResult: (payload: any) => ({
        type: HOME_ACTIONS.SET_RESULT,
        payload
    } as const)
}
 
export type HomeActionsType = InferActionsTypes<typeof homeActions>