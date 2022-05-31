import { DateType, IAvailableStores } from 'types'

export interface ICommon {
    stores: IValue[]
    segments: IValue[]
    availableStores: IAvailableStores[]
    availableCities: IValue[]
    availableFormats: IValue[]
    filterStores: IAvailableStores[]
    checkStores: IAvailableStores[]
    availableProducers: IValue[]
    availableWaresGroups: IValue[]
    availableTempModes: IValue[]
    instruction: IInstruction
}

export interface IValue {
    id: string
    value: string
}

export type ResponseStoresType = {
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

export interface IInstructionApi {
    router: string
    path: string
}

export interface IInstruction {
    undersupply: string | null
    scheduleDelivery: string | null
    invoice: string | null
    penaltyregistry: string | null
    undersupplyReport: string | null
    priceChange: string | null
}
