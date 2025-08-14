import { apiSlice } from "api/apiSlice"
import { ISmsResultResponse, ISmsResultRequest } from "./types"

export const authApi = apiSlice.injectEndpoints({
    endpoints: (builder) => {
        return {
            getSmsResult: builder.query<ISmsResultResponse, ISmsResultRequest>({
                query: (params) => {
                    return `/auth/sms_result/${params.login}/${params.phone}`
                },
            }),
            // TODO доработать запрос, когда будет готов метод на бэке
            checkBitrixPortal: builder.query<true, void>({
                query: () => {
                    return "/check/portal"
                },
            }),
        }
    },
})
