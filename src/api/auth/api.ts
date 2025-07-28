import { apiSlice } from "api/apiSlice"
import {
    ISmsResultResponse,
    ISmsResultRequest,
    ICheckHealth1CResponse,
} from "./types"

export const authApi = apiSlice.injectEndpoints({
    endpoints: (builder) => {
        return {
            getSmsResult: builder.query<ISmsResultResponse, ISmsResultRequest>({
                query: (params) => {
                    return `/auth/sms_result/${params.login}/${params.phone}`
                },
            }),
            check1CService: builder.query<ICheckHealth1CResponse, void>({
                query: () => "/auth/health",
                transformResponse: (response: {
                    data: ICheckHealth1CResponse
                }) => {
                    return response?.data || {}
                },
            }),
        }
    },
})
