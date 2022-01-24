export interface ICommon {
    shops: ShopType[]
    segments: SegmentType[]
}

export type ResponseShopsType = {
    resultCode: number
    message: string[]
    data: ShopType[]
}

export type ShopType = {
    id: string
    value: string
}

export type ResponseSegmentsType = {
    resultCode: number
    message: string[]
    data: SegmentType[]
}

export type SegmentType = {
    id: string
    value: string
}
