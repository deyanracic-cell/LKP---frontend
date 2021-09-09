export interface IAuth {
    access_token: string | null
    refresh_token: string | null
    expires_in: number,
    tokenIsRefresh: boolean
}
export interface ILogin {
    login: string
    password: string
}
export interface ICheckLogin {
    login: string
}
export interface ISendSms {
    login: string
    phone: string
}
export interface IConfirmSms {
    login: string
    phone: string
    code: string
}