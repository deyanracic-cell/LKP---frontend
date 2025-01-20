import { apiSlice } from "api/apiSlice"
import { ISmsResultResponse, ISmsResultRequest } from "./types"

export const authApi = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        getSmsResult: builder.query<ISmsResultResponse, ISmsResultRequest>({
            query: (params) =>
                `/auth/sms_result/${params.login}/${params.phone}`,
        }),
    }),
})
