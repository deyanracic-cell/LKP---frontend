import { ICommonResponse } from "api/types"

export interface ITurnoverReportGetRequest {
    supplierId: string
    dateStart: string
    dateEnd: string
}

export interface ITurnoverReportData {
    month: string
    turnover: number
    year: string
    id: number | string
}
export interface ITurnoverReportResponse extends ICommonResponse {
    data: ITurnoverReportData[]
}
