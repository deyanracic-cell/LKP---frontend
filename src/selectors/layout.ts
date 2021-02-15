import { IRootState } from 'redux/reducers/state'
import { IMenu, IMenuItem, MenuKeys } from 'types'
import { createSelector } from 'reselect'
import { BarsOutlined, CarOutlined } from '@ant-design/icons'


const selectLocationPath = (state: IRootState) => state.router.location.pathname
const selectRoles = (state: IRootState) => state.user.roles

export const menuItems = (roles: string[]): IMenuItem[] => {
    const menu = [
        { key: 'supplier-tasks', link: '/supplier-tasks', title: 'Мои задачи', icon: BarsOutlined}
    ]

    if(roles.indexOf('supplier-undersupply') > -1)
        menu.push({ key: 'supplier-undersupply', link: '/undersupply', title: 'Недопоставки', icon: CarOutlined })

    return menu
}          

//Жесткая залепа для проверки функционала. Необходимо реализовать соответствие с типами
const selectMenu = (pathname: string, roles: string[]): IMenu => {
    const _menu = menuItems(roles)
    
    if(pathname === '/undersupply')
        return { selectedKeys: MenuKeys.SupplierUndersupply, menuItems: _menu }

    return { selectedKeys: MenuKeys.SupplierTasks, menuItems: _menu }
}

export const menuSelector = createSelector([selectLocationPath, selectRoles], (pathname, roles) => selectMenu(pathname, roles))

export const selectUserState = (state: IRootState) => state.user

