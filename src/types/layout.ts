import { IAuth } from "./auth";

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
    auth: IAuth
}