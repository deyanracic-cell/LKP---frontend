import { DateType, IAvailableShops } from "types"

export interface ICommon {
    shops: IValue[]
    segments: IValue[]
    availableShops: IAvailableShops[]
    availableCities: IValue[]
    availableFormats: IValue[]
    filterShops: IAvailableShops[]
    checkShops: IAvailableShops[]
    availableProducers: IValue[]
    availableWaresGroups: IValue[]
    availableTempModes: IValue[]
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


export interface IPeriod {
    startDate: DateType
    endDate: DateType
}
