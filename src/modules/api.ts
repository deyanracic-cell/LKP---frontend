import { ENDPOINTS } from 'modules/endpoints'
import { lsRefreshToken, lsSaveToken, lsToken } from 'modules/local_storage/token'
import { IEndpoints, IToken } from 'types'

const BASE_URL = 'http://rn-lkp-fe01-test.samberi.com'

export async function updateRefreshToken() {
    const refrToken: string | null = lsRefreshToken()
    try {
        const response = await fetch(`${BASE_URL}${'/auth/tokenrefresh'}`, {
            method: 'POST',
            body: JSON.stringify({"refresh": refrToken}),
            headers: {
                'Content-Type': 'application/json'
            }
        })
        
        const result = await response.json()
        
        if(!response.ok)
            throw result.message || result.detail || 'неизвестная ошибка'

        return result

    } catch(e) {
        throw(e)
    }
}

let refreshToken = (): IToken => {
    updateRefreshToken()
    .then(res => {
        if (res && res.resultCode === 0) {
            const token = {'data': res.data}
            lsSaveToken(token)
            return token
        }
        else
            return null

    })
    .catch(error => {
        return null
    })

    return lsToken()
}

let jwtToken = (): string => {
    const token: IToken = lsToken()

    if (!token.data.access_token)
        return ''

    if (token.data.expires_in) {
        if (Date.now() - 300 * 1000 >= token.data.expires_in) {
            try {
                const refrToken = refreshToken()
                if(refrToken && refrToken.data.access_token)
                    return refrToken.data.access_token
                else
                   return ''
            } catch {
                return ''
            }
        }
    }
    return token.data.access_token
}

class Api {
    baseUrl: string
    endpoints: IEndpoints

    constructor(baseUrl: string, endpoints: IEndpoints) {
        this.baseUrl = baseUrl
        this.endpoints = endpoints
    }

    async fetch(endpoint: string, parameters: string[] = [], data: any = undefined) {
        const {method, uri} = this.endpoints[endpoint];
        const access_token = jwtToken()
        let headers: { } = {
            'Content-Type': 'application/json'
        }
        headers = access_token ? {...headers, 'Authorization': `JWT ${access_token}`} : headers

        try {
            const response = await fetch(`${this.baseUrl}${uri}/${parameters.join('/')}`, {
                method,
                body: JSON.stringify(data),
                headers
            })
            
            const result = await response.json()
            if(!response.ok) 
                throw result.message || result.detail || 'неизвестная ошибка'

            return result
        } catch(e) {
            throw(e)
        }
    }
}

export default new Api(BASE_URL, ENDPOINTS)