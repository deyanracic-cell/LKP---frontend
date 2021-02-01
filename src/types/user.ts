export interface IUser {
    login: string | null
    email: string | null
    avatar: string | null
    name: string | null
    roles: Array<string>
}