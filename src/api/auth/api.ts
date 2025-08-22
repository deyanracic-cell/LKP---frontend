import { apiSlice } from "api/apiSlice"
import {
    ISmsResultResponse,
    ISmsResultRequest,
    ICheckBitrixPortalResponse,
} from "./types"

export const authApi = apiSlice.injectEndpoints({
    endpoints: (builder) => {
        return {
            getSmsResult: builder.query<ISmsResultResponse, ISmsResultRequest>({
                query: (params) => {
                    return `/auth/sms_result/${params.login}/${params.phone}`
                },
            }),
            checkBitrixPortal: builder.query<ICheckBitrixPortalResponse, void>({
                query: () => {
                    return "/auth/checkPortal"
                },
            }),
        }
    },
})
