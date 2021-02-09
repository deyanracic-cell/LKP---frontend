import { IRootState } from 'redux/reducers/state'
import { IMenu, MenuKeys } from 'types'


//Жесткая залепа для проверки функционала. Необходимо реализовать соответствие с типами
export const selectMenu = (state: IRootState): IMenu => {
    if(state.router.location)
        if(state.router.location.pathname === '/undersupply')
            return { selectedKeys: MenuKeys.SupplierUndersupply }

    return { selectedKeys: MenuKeys.SupplierTasks }
}