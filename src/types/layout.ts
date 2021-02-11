import { IAuth } from "./auth";
import { IUser } from "./user";

export interface ISupplierInfo {
    name: string
}

export enum MenuKeys{
    SupplierTasks = 'supplier-tasks',
    SupplierUndersupply = 'supplier-undersupply'
}

export interface IMenu {
    selectedKeys: MenuKeys
}

export interface ILayout {
    supplierInfo: ISupplierInfo
    user: IUser
}

export interface ILoginProps {
    user: IUser
    logout: () => void
}