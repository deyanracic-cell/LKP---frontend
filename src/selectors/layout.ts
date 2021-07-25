import { IRootState } from 'redux/reducers/state'
import { IMenu, IMenuItem, ISupplier, IUser, MenuKeys } from 'types'
import { createSelector } from 'reselect'
import { HomeOutlined } from '@ant-design/icons'
import { ReactComponent as UndersupplyIcon } from 'icons/undersupply_mini.svg'

const selectLocationPath = (state: IRootState) => state.router.location.pathname
const selectRoles = (state: IRootState) => state.user.roles
export const selectMenuFoldState = (state: IRootState) => state.app.MenuFold

export const menuItems = (roles: string[]): IMenuItem[] => {
    const menu = []

    menu.push({
        key: 'main',
        link: '/',
        title: 'ГЛАВНАЯ',
        icon: HomeOutlined,
    })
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
const selectMenu = (
    pathname: string,
    roles: string[],
    menuFold: boolean
): IMenu => {
    const _menu = menuItems(roles)

    console.debug('pathname:', pathname)
    if (pathname === '/')
        return {
            selectedKeys: MenuKeys.Main,
            menuItems: _menu,
            menuFold: menuFold,
            pathname: pathname,
        }

    if (pathname === '/services/undersupply')
        return {
            selectedKeys: MenuKeys.SupplierUndersupply,
            menuItems: _menu,
            menuFold: menuFold,
            pathname: pathname,
        }

    return {
        selectedKeys: MenuKeys.SupplierTasks,
        menuItems: _menu,
        menuFold: menuFold,
        pathname: pathname,
    }
}

export const menuSelector = createSelector(
    [selectLocationPath, selectRoles, selectMenuFoldState],
    (pathname, roles, menuFold) => selectMenu(pathname, roles, menuFold)
)
export const selectUserState = (state: IRootState) => state.user
export const selectSupplierState = (state: IRootState) =>
    state.user.current_supplier

export const selectRootrState = (state: IRootState) => state

export const selectSupplierWithIdState = (
    state: IUser,
    id: string
): ISupplier => {
    const supplier = state.suppliers.find((supplier) => supplier.id === id)
    return supplier ? supplier : state.current_supplier
}
