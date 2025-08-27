/* eslint-disable */

import { AUTH_REFRESH_TOKEN, ENDPOINTS } from "modules/endpoints"
import { IEndpoints, OnUnauthorized } from "types"
import {
    lsAccessToken,
    lsDeleteToken,
    lsRefreshToken,
    lsSaveToken,
} from "./local_storage/token"
import api from "modules/api"
import { mutex } from "api/apiSlice"
import CONFIGS from "config/env/environment"

export const SERVER = CONFIGS.BASE_URL
export const BASE_URL = CONFIGS.BASE_URL
// export const BASE_URL = '' //тест!
// export const BASE_URL = "http://127.0.0.1:8080";

function objToQueryString(obj: any) {
    const keyValuePairs = []
    for (const key in obj) {
        keyValuePairs.push(
            encodeURIComponent(key) + "=" + encodeURIComponent(obj[key])
        )
    }
    return keyValuePairs.join("&")
}

const refreshToken = async () => {
    const refresh = lsRefreshToken()

    if (!refresh) return

    let data
    try {
        data = (
            await api.fetchWithoutAuth(
                AUTH_REFRESH_TOKEN,
                {},
                {
                    refreshToken: refresh,
                }
            )
        ).data
    } catch (e) {
        window.location.href = "/"
    }

    if (data) {
        lsSaveToken({ data })
    }
}

async function jwtToken() {
    return lsAccessToken()
}

const onUnauthorized = () => {
    lsDeleteToken()
    window.location.href = "/"
}

const rawErrorEndpoints = ["/api/v1.0/auth/login"]

class Api {
    baseUrl: string
    endpoints: IEndpoints
    readonly onUnauthorized?: OnUnauthorized

    constructor(
        baseUrl: string,
        endpoints: IEndpoints,
        onUnauthorized?: OnUnauthorized
    ) {
        this.baseUrl = baseUrl
        this.endpoints = endpoints
        this.onUnauthorized = onUnauthorized
    }

    _header(accessToken: string | null, contentType?: string) {
        const headers: Record<string, string> = {
            "Content-Type": contentType ?? "application/json",
        }

        if (accessToken) {
            headers.Authorization = `JWT ${accessToken}`
        }

        return headers
    }

    async _fetch(
        endpoint: string,
        params: Record<string, string> = {},
        data?: any,
        queryParams: Record<string, string | string[]> = {},
        contentType?: string
    ) {
        const accessToken = await jwtToken()
        const { method, uri, parameters } = this.endpoints[endpoint]
        const headers = this._header(accessToken, contentType)
        const uriParams = parameters.map((key: string) =>
            key in params ? params[key] : ""
        )
        const uriQueryParams = objToQueryString(queryParams)

        return await fetch(
            `${this.baseUrl}${uri}${
                uriParams.length > 0 ? "/" : ""
            }${uriParams.join("/")}${
                uriQueryParams !== "" ? "?" : ""
            }${uriQueryParams}`,
            {
                method,
                body: JSON.stringify(data),
                headers,
            }
        )
    }

    async fetchWithoutAuth(
        endpoint: string,
        parameters: Record<string, string> = {},
        data: any = undefined
    ) {
        const response = await this._fetch(endpoint, parameters, data)
        const result = await response.json()
        if (!response.ok)
            throw (
                result.message ||
                result.detail ||
                result.messages[0] ||
                "неизвестная ошибка"
            )

        return result
    }

    async fetch(
        endpoint: string,
        parameters: { [key: string]: string } = {},
        data: any = undefined,
        query: { [key: string]: string | string[] } = {},
        contentType?: string
    ) {
        try {
            await mutex.waitForUnlock()
            let response = await this._fetch(
                endpoint,
                parameters,
                data,
                query,
                contentType
            )

            if (response.status === 401) {
                if (!mutex.isLocked()) {
                    const release = await mutex.acquire()
                    try {
                        await refreshToken()
                        response = await this._fetch(
                            endpoint,
                            parameters,
                            data,
                            query
                        )
                    } finally {
                        release()
                    }
                } else {
                    await mutex.waitForUnlock()
                    response = await this._fetch(
                        endpoint,
                        parameters,
                        data,
                        query
                    )
                }
            }

            if (response.status === 401) {
                this.onUnauthorized?.()
            }

            if (response.headers.get("Content-type")?.includes("json")) {
                const result = await response.json()
                const isRawErrorEndpoint = rawErrorEndpoints.includes(endpoint)

                if (!response.ok) {
                    if (isRawErrorEndpoint) {
                        throw result
                    } else {
                        throw (
                            result.message ||
                            result.detail ||
                            result.messages[0] ||
                            "неизвестная ошибка"
                        )
                    }
                }

                return result
            } else {
                return await response.blob()
            }
        } catch (e) {
            throw e
        }
    }
}

export default new Api(BASE_URL, ENDPOINTS, onUnauthorized)
