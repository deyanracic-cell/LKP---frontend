import { IToken } from "types"

const lsAccess_token = 'zG6zzcTZkKlecSRW'
const lsRefresh_token = 'q0WzG74wqX3jGVdz'
const lsExpires_in = 'hlQVGypN3cc7ZFop'
const tokenStorageName: string = 'smb_lkp_fBqaSaXy81OonoZ2'

const mapToken = () => {
    const map = new Map()

    map.set(lsAccess_token, 'access_token')
    map.set(lsRefresh_token, 'refresh_token')
    map.set(lsExpires_in, 'expires_in')
    map.set('access_token', lsAccess_token)
    map.set('refresh_token', lsRefresh_token)
    map.set('expires_in', lsExpires_in)

    return map
}

const tokenFromStorage = (tokenData: string) => { 
    const lsData = JSON.parse(tokenData)
    const map = mapToken()

    return {
        data: {
            access_token: lsData.data[map.get('access_token')],
            refresh_token: lsData.data[map.get('refresh_token')],
            expires_in: lsData.data[map.get('expires_in')]
        }
    }
}

export let lsToken = (): IToken => {
    const tokenData = localStorage.getItem(tokenStorageName)
    try {
        return tokenData ? tokenFromStorage(tokenData) :
                            {data: {access_token: null, refresh_token: null, expires_in: 0}}
    }
    catch (error){
        return {data:{access_token: null, refresh_token: null, expires_in: 0}}
    }
}

export let lsAccessToken = (): string | null => {
    const tokenData = lsToken()
    return tokenData.data.access_token
}

export let lsRefreshToken = (): string | null => {
    const tokenData = lsToken()
    return tokenData.data.refresh_token
}

export const lsSaveToken = (token: IToken) => {
    const map = mapToken()

    localStorage.setItem(tokenStorageName, JSON.stringify({
        data: {
            [map.get('access_token')]: token.data.access_token,
            [map.get('refresh_token')]: token.data.refresh_token,
            [map.get('expires_in')]: token.data.expires_in,
        }
    }))
}

export let lsDeleteToken = () => {
    localStorage.removeItem(tokenStorageName)
}