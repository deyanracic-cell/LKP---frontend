export interface ISupplier {
    id: string
    value: string
}

export interface IUser {
    login: string | null
    email: string | null
    avatar: string | null
    name: string | null
    roles: string[]
    suppliers: ISupplier[]
    current_supplier: ISupplier
}
