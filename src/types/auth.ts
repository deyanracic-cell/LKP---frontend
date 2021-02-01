export interface IAuth {
    access_token: string | null
    refresh_token: string | null
    expires_in: number
}

export interface ILogin {
    email: string
    password: string
}