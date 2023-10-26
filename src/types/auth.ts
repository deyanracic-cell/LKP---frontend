export interface IAuth {
    accessToken: string | null
    refreshToken: string | null
    expiresIn: number,
    tokenIsRefresh: boolean
}
export interface ILogin {
    login: string
    password: string
    navigate: any
}
export interface ICheckLogin {
    login: string
    navigate: any
}
export interface ISendSms {
    login: string
    phone: string
    navigate?: any
}
export interface IConfirmSms {
    login: string
    phone: string
    code: string
    navigate: any
}


export interface IValueLabel {
    value: string;
    label: string;
  }