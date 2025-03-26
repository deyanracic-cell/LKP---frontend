import { apiSlice } from "api/apiSlice"
import { ITurnoverReportResponse, ITurnoverReportGetRequest } from "./types"

export const widgetsApi = apiSlice.injectEndpoints({
    endpoints: (builder) => {
        return {
            getTurnoverReport: builder.query<
                ITurnoverReportResponse,
                ITurnoverReportGetRequest
            >({
                query: (params) => {
                    return `/banners/trade_turnover/${params.supplierId}/${params.dateStart}/${params.dateEnd}`
                },
            }),
        }
    },
})
