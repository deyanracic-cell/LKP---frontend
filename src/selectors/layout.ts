import { IRootState } from 'redux/reducers/state'
import { IMenu, MenuKeys } from 'types'
import { createSelector } from 'reselect'

const selectLocationPath = (state: IRootState) => state.router.location.pathname

//Жесткая залепа для проверки функционала. Необходимо реализовать соответствие с типами
const selectMenu = (pathname: string): IMenu => {
    if(pathname === '/undersupply')
        return { selectedKeys: MenuKeys.SupplierUndersupply }

    return { selectedKeys: MenuKeys.SupplierTasks }
}

export const menuSelector = createSelector(selectLocationPath, (pathname) => selectMenu(pathname))

export const selectUserState = (state: IRootState) => state.user

