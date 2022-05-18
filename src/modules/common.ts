import { notification } from 'antd'

type CheckFetchResponseResultType = {
    error: boolean
    message: string
    loading: boolean
    data: any
}

export const openNotification = (
    type: 'success' | 'info' | 'error' | 'warning',
    message: string,
    description: string
) => {
    // @ts-ignore
    notification[type]({
        message: message,
        description: description,
    })
}

export const checkFetchResponse = (resp: any) => {
    let result: CheckFetchResponseResultType = {
        error: false,
        message: '',
        loading: false,
        data: undefined,
    }
    if (resp.loading) {
        result.loading = true
        return result
    }
    if (resp.error !== null) {
        result.error = true
        result.message = resp.error
        return result
    }
    if (resp.data !== null) {
        if (resp.data.resultCode === 1) {
            result.error = true
            result.message = resp.data.messages
            return result
        }
        result.data = resp.data.data
    }
    return result
}

export function objToQueryString(obj: any) {
    const keyValuePairs = []
    for (const key in obj) {
        keyValuePairs.push(
            encodeURIComponent(key) + '=' + encodeURIComponent(obj[key])
        )
    }
    return keyValuePairs.join('&')
}
