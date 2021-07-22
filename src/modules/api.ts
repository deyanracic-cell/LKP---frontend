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

// async function refreshToken() {
//     waitTokenRefresh()
//     const storeAuth = store.getState().auth

//     if (!storeAuth) return ''

//     const auth = storeAuth
//     if (auth.expires_in) {
//         if (Date.now() - 100 * 1000 >= auth.expires_in) {
//             try {
//                 await store.dispatch(
//                     authActions.refreshToken(auth.refresh_token as string)
//                 )
//             } catch (e) {
//                 throw Error('Ошибка при обновлении токена: ' + e)
//             }
//         }
//     }
// }

async function refreshToken() {
    waitTokenRefresh()
    const storeAuth = store.getState().auth

    if (!storeAuth) return ''

    try {
        await store.dispatch(
            authActions.refreshToken(storeAuth.refresh_token as string)
        )
    } catch (e) {
        throw Error('Ошибка при обновлении токена: ' + e)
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

    _header(access_token: string | null) {
        let headers: {} = {
            'Content-Type': 'application/json',
        }
        headers = access_token
            ? { ...headers, Authorization: `JWT ${access_token}` }
            : headers

        return headers
    }

    async _fetch(endpoint: string, parameters: string[], data: any) {
        const access_token = await jwtToken()
        const { method, uri } = this.endpoints[endpoint]
        const headers = this._header(access_token)

        const res = await fetch(
            `${this.baseUrl}${uri}/${parameters.join('/')}`,
            {
                method,
                body: JSON.stringify(data),
                headers,
            }
        )
        return res

        // try {
        //     const response = await fetch(
        //         `${this.baseUrl}${uri}/${parameters.join('/')}`,
        //         {
        //             method,
        //             body: JSON.stringify(data),
        //             headers
        //         }
        //     )

        //     if (response.status === 401) {
        //         await refreshToken()
        //     }

        //     const result = await response.json()
        //     if (!response.ok)
        //         throw (
        //             result.message ||
        //             result.detail ||
        //             result.messages[0] ||
        //             'неизвестная ошибка'
        //         )

        //     return result
        // } catch (e) {
        //     throw e
        // }
    }

    async fetchWithoutAuth(
        endpoint: string,
        parameters: string[] = [],
        data: any = undefined
    ) {
        const f = this._fetch(endpoint, parameters, data)
        return f
    }

    async fetch(
        endpoint: string,
        parameters: string[] = [],
        data: any = undefined
    ) {
        // await refreshToken()
        // const access_token = await jwtToken()
        // return await this._fetch(
        //     endpoint,
        //     access_token as string,
        //     parameters,
        //     data
        // )

        try {
            let response = await this._fetch(endpoint, parameters, data)

            if (response.status === 401) {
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
