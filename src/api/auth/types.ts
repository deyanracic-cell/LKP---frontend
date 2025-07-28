import { ICommonResponse } from "api/types"

export interface ISmsResultRequest {
    login: string | null
    phone: string | null
    smsWasSend: boolean | null
}
export interface ISmsResultResponse extends ICommonResponse {
    data: {
        phone: string
        sended: boolean
        text: string
    }
}

export interface ICheckHealth1CResponse {
    [key: string]: string
}
