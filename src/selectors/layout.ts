import { IRootState } from 'redux/reducers/state'
import { IMenu, IMenuItem, MenuKeys } from 'types'
import { createSelector } from 'reselect'
import { CarOutlined } from '@ant-design/icons'
import { ReactComponent as UndersupplyIcon } from 'icons/undersupply_mini.svg'

const selectLocationPath = (state: IRootState) => state.router.location.pathname
const selectRoles = (state: IRootState) => state.user.roles

export const menuItems = (roles: string[]): IMenuItem[] => {
    const menu = []

    if (roles.indexOf('supplier-undersupply') > -1)
        menu.push({
            key: 'supplier-undersupply',
            link: '/services/undersupply',
            title: 'НЕДОПОСТАВКИ',
            icon: UndersupplyIcon,
        })

    return menu
}

//Жесткая залепа для проверки функционала. Необходимо реализовать соответствие с типами
const selectMenu = (pathname: string, roles: string[]): IMenu => {
    const _menu = menuItems(roles)

    if (pathname === '/services/undersupply')
        return { selectedKeys: MenuKeys.SupplierUndersupply, menuItems: _menu }

    return { selectedKeys: MenuKeys.SupplierTasks, menuItems: _menu }
}

export const menuSelector = createSelector(
    [selectLocationPath, selectRoles],
    (pathname, roles) => selectMenu(pathname, roles)
)
export const selectUserState = (state: IRootState) => state.user
