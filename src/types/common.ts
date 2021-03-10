export interface ICommon {
    shops: ShopsType[]
    segments: SegmentsType[]
}

export type ShopsType = {
    id: string
    value: string
}

export type SegmentsType = {
    id: string
    value: string
}
