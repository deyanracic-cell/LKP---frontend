import { IUser } from './user'

export interface ISupplierInfo {
    name: string,
    menuFold: boolean
}

export enum MenuKeys {
    Main = 'main',
    SupplierTasks = 'supplier-tasks',
    SupplierUndersupply = 'supplier-undersupply',
}

export interface IMenuItem {
    key: string
    link: string
    title: string
    icon: any
}
export interface IMenu {
    menuItems: IMenuItem[]
    selectedKeys: MenuKeys
    menuFold: boolean,
    pathname: string
}

export interface ILayout {
    user: IUser
}

export interface ILoginProps {
    user: IUser
    menuFold: boolean
    logout: () => void
    editCollapsed: () => void
}
