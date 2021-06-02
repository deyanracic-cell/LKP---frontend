export interface IUser {
    login: string | null
    email: string | null
    avatar: string | null
    name: string | null
    roles: string[]
    suppliers: {
        id: string,
        value: string
    } []
    current_supplier: {
        id: string,
        value: string
    }
}