// Need to use the React-specific entry point to import createApi

import {
    BaseQueryFn,
    FetchArgs,
    fetchBaseQuery,
    FetchBaseQueryError,
} from "@reduxjs/toolkit/query/react"
import { mutex } from "api/apiSlice"
import { BASE_URL } from "modules/api"
import { AUTH_REFRESH_TOKEN } from "modules/endpoints"
import { API_VERSION } from "modules/endpoints/base"
import {
    lsAccessToken,
    lsRefreshToken,
    lsSaveToken,
} from "modules/local_storage/token"
import { IToken } from "types"

export const baseQueryWithoutAuth = fetchBaseQuery({
    baseUrl: `${BASE_URL}`,
})

export const baseQuery = fetchBaseQuery({
    baseUrl: `${BASE_URL}${API_VERSION}`,
    // eslint-disable-next-line
    prepareHeaders: (headers, { getState, endpoint }) => {
        const token = lsAccessToken()

        const UPLOAD_ENDPOINTS = ["postFile"]

        if (!UPLOAD_ENDPOINTS.includes(endpoint)) {
            headers.set("content-type", "application/json")
        }
        // headers.set("Content-Type", "application/json");
        headers.set("Allowed-Origins", "*")
        headers.set("Access-Control-Allow-Origin", "*")
        if (token) {
            headers.set("authorization", `JWT ${token}`)
        }
        return headers
    },
})

export const baseQueryWithReauth: BaseQueryFn<
    string | FetchArgs,
    unknown,
    FetchBaseQueryError
> = async (args, api, extraOptions) => {
    await mutex.waitForUnlock()
    let result = await baseQuery(args, api, extraOptions)
    //   if (true) {
    if (result.error && result.error.status === 401) {
        if (!mutex.isLocked()) {
            const release = await mutex.acquire()
            try {
                // try to get a new token
                const refresh = lsRefreshToken()
                const refreshResult = await baseQueryWithoutAuth(
                    {
                        url: AUTH_REFRESH_TOKEN,
                        method: "POST",
                        body: { refreshToken: refresh },
                    },
                    api,
                    extraOptions
                )
                if (refreshResult.data) {
                    lsSaveToken(refreshResult.data as IToken)
                    // store the new token
                    // retry the initial query
                    result = await baseQuery(args, api, extraOptions)
                } else {
                    window.location.href = "/"
                }
            } finally {
                release()
            }
        } else {
            await mutex.waitForUnlock()
            result = await baseQuery(args, api, extraOptions)
        }
    } else if (
        // чтобы запросы, которые с ошибкой нашей, отваливались в ошибку
        result.data &&
        typeof result.data === "object" &&
        "resultCode" in (result.data as Record<string, unknown>) &&
        (result.data as { resultCode: unknown }).resultCode === 1
    ) {
        // @ts-ignore
        result.error = { status: "FETCH_ERROR", data: result.data }
    }
    // else if (
    // чтобы запросы, которые с ошибкой нашей, отваливались в ошибку
    //     result.data &&
    //     "resultCode" in result.data &&
    //     result.data["resultCode"] === 1
    // ) {
    //     // @ts-ignore
    //     result.error = { status: "FETCH_ERROR", data: result.data }
    // }
    return result
}
