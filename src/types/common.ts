export interface ICommon {
    shops: IValue[]
    segments: IValue[]
}

export interface IValue {
    id: string
    value: string
}

export type ResponseShopsType = {
    resultCode: number
    message: string[]
    data: IValue[]
}

export type ResponseSegmentsType = {
    resultCode: number
    message: string[]
    data: IValue[]
}
