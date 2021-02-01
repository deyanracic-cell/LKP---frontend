import { IAuth } from "./auth";

export interface ISupplierInfo {
    name: string
}

export interface ILayout {
    supplierInfo: ISupplierInfo
    auth: IAuth
}