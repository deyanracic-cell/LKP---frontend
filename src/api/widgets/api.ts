import { apiSlice } from "api/apiSlice"
import {
    ITurnoverReportResponse,
    ITurnoverReportGetRequest,
    IPlanFactResponse,
    IPlanFactPostRequest,
} from "./types"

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
            postPlanFactDivergence: builder.query<
                IPlanFactResponse,
                IPlanFactPostRequest
            >({
                query: (params) => {
                    return {
                        url: `/outsourcing/report/plan_fact_divergence`,
                        method: "POST",
                        body: params,
                    }
                },
            }),
        }
    },
})
