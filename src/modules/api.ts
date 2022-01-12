import { AUTH_REFRESH_TOKEN, ENDPOINTS } from 'modules/endpoints'
import { IEndpoints } from 'types'
import store from 'redux/store'
import {
    lsAccessToken,
    lsRefreshToken,
    lsSaveToken,
} from './local_storage/token'
import api from 'modules/api'

<<<<<<< HEAD
// const BASE_URL = 'https://rn-lkp-fe01-test.samberi.com'
const BASE_URL = 'http://127.0.0.1:8000'
=======
const BASE_URL = 'https://rn-lkp-fe01-test.samberi.com'
// const BASE_URL = 'http://127.0.0.1:8000'
>>>>>>> 3c0932e4a7a65b7055b30995442874abc71b0aca

// function sleep(ms: number) {
//     return new Promise((resolve) => setTimeout(resolve, ms))
// }

// async function waitTokenRefresh() {
//     for (let i = 0; i < 4; i++) {
//         const storeAuth = store.getState().auth
//         if (!storeAuth || storeAuth.tokenIsRefresh) await sleep(200)
//         else return
//     }
// }

const refreshToken = async () => {
    const refresh = lsRefreshToken()

    if (!refresh) return

    let data
    try {
        data = (
            await api.fetchWithoutAuth(AUTH_REFRESH_TOKEN, [], {
                refreshToken: refresh,
            })
        ).data
    } catch (e) {}
    if (data) {
        lsSaveToken({ data: data })
    }
}

async function jwtToken() {
    return lsAccessToken()
}

class Api {
    baseUrl: string
    endpoints: IEndpoints

    constructor(baseUrl: string, endpoints: IEndpoints) {
        this.baseUrl = baseUrl
        this.endpoints = endpoints
    }

    _header(accessToken: string | null) {
        let headers: {} = {
            'Content-Type': 'application/json',
        }
        headers = accessToken
            ? { ...headers, Authorization: `JWT ${accessToken}` }
            : headers

        return headers
    }

    async _fetch(endpoint: string, parameters: string[], data: any) {
        const accessToken = await jwtToken()
        const { method, uri } = this.endpoints[endpoint]
        const headers = this._header(accessToken)

        return await fetch(
            `${this.baseUrl}${uri}${
                parameters.length > 0 ? '/' : ''
            }${parameters.join('/')}`,
            {
                method,
                body: JSON.stringify(data),
                headers,
            }
        )
    }

    async fetchWithoutAuth(
        endpoint: string,
        parameters: string[] = [],
        data: any = undefined
    ) {
        const response = await this._fetch(endpoint, parameters, data)
        const result = await response.json()
        if (!response.ok)
            throw (
                result.message ||
                result.detail ||
                result.messages[0] ||
                'неизвестная ошибка'
            )

        return result
    }

    async fetch(
        endpoint: string,
        parameters: string[] = [],
        data: any = undefined
    ) {
        try {
            let response = await this._fetch(endpoint, parameters, data)

            if (response.status === 401 || response.status === 403) {
                await refreshToken()
                response = await this._fetch(endpoint, parameters, data)
            }

            const result = await response.json()
            if (!response.ok)
                throw (
                    result.message ||
                    result.detail ||
                    result.messages[0] ||
                    'неизвестная ошибка'
                )

            return result
        } catch (e) {
            throw e
        }
    }
}

export default new Api(BASE_URL, ENDPOINTS)
