export interface ISupplier {
    id: string
    value: string
}

export interface IUnAuthUser {
    login: string | null
    not_use_phone: boolean | null
    phone: string | null
    sms_was_send: boolean | null
    show_phone: boolean | null
    show_password: boolean | null
}

export interface IUser {
    login: string | null
    email: string | null
    avatar: string | null
    name: string | null
    roles: string[]
    suppliers: ISupplier[]
    current_supplier: ISupplier
    not_use_phone: boolean | null
    phone: string | null
    sms_was_send: boolean | null
    unauth: IUnAuthUser
}
