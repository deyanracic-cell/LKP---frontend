import { DateType } from 'types'

export interface IAvailableStores extends IValue {
    city: IValue
    format: IValue
    region: IValue
}
export interface ICommon {
    stores: IValue[]
    segments: IValue[]
    availableStores: IAvailableStores[]
    availableCities: IValue[]
    availableFormats: IValue[]
    filterStores: IAvailableStores[]
    checkStores: IAvailableStores[]
    availableProducers: IOptions[]
    availableWaresGroups: IOptions[]
    availableTempModes: IOptions[]
    instruction: IInstruction
}

export interface IOptions {
    id: string
    value: string
    disabled: boolean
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
    outsourcing: string | null
}
