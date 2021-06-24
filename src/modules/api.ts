import { ENDPOINTS } from 'modules/endpoints'
import { IEndpoints } from 'types'
import store from 'redux/store'
import { authActions } from 'redux/actions'

const BASE_URL = 'https://rn-lkp-fe01-test.samberi.com'
//const BASE_URL = 'http://127.0.0.1:8000'

function sleep(ms: number) {
    return new Promise((resolve) => setTimeout(resolve, ms))
}

async function waitTokenRefresh() {
    for (let i = 0; i < 4; i++) {
        const storeAuth = store.getState().auth
        if (!storeAuth || storeAuth.tokenIsRefresh) await sleep(100)
        else return
    }
}

async function refreshToken() {
    waitTokenRefresh()
    const storeAuth = store.getState().auth

    if (!storeAuth) return ''

    const auth = storeAuth
    if (auth.expires_in) {
        if (Date.now() - 100 * 1000 >= auth.expires_in) {
            try {
                await store.dispatch(
                    authActions.refreshToken(auth.refresh_token as string)
                )
            } catch (e) {
                throw 'Ошибка при обновлении токена: ' + e
            }
        }
    }
}

async function jwtToken() {
    return store.getState().auth.access_token
}

class Api {
    baseUrl: string
    endpoints: IEndpoints

    constructor(baseUrl: string, endpoints: IEndpoints) {
        this.baseUrl = baseUrl
        this.endpoints = endpoints
    }

    async _fetch(
        endpoint: string,
        access_token: string | null,
        parameters: string[],
        data: any
    ) {
        const { method, uri } = this.endpoints[endpoint]

        let headers: {} = {
            'Content-Type': 'application/json',
        }
        headers = access_token
            ? { ...headers, Authorization: `JWT ${access_token}` }
            : headers

        try {
            const response = await fetch(
                `${this.baseUrl}${uri}/${parameters.join('/')}`,
                {
                    method,
                    body: JSON.stringify(data),
                    headers,
                }
            )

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

    async fetchWithoutAuth(
        endpoint: string,
        parameters: string[] = [],
        data: any = undefined
    ) {
        return this._fetch(endpoint, null, parameters, data)
    }

    async fetch(
        endpoint: string,
        parameters: string[] = [],
        data: any = undefined
    ) {
        await refreshToken()
        const access_token = await jwtToken()
        return await this._fetch(
            endpoint,
            access_token as string,
            parameters,
            data
        )
    }
}

export default new Api(BASE_URL, ENDPOINTS)
