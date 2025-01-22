/* eslint-disable */

import { notification } from "antd"
import { isString } from "lodash"

type CheckFetchResponseResultType = {
    error: boolean
    message: string
    loading: boolean
    data: any
}

export const openNotification = (
    type: "success" | "info" | "error" | "warning",
    message: string,
    description: string
) => {
    notification.open({
        message: message,
        description: description,
        type: type,
    })
}

export const checkFetchErrorMessage = (error: any) => {
    let errorMsg = ""
    if (isString(error)) {
        errorMsg = error
    } else if ("data" in error) {
        if ("messages" in error.data) {
            errorMsg = error.data.messages[0]
        } else if ("detail" in error.data) {
            errorMsg = error.data.detail
        } else {
            errorMsg = error.data
        }
    } else if ("error" in error) {
        errorMsg = error.error
    }
    return errorMsg
}

export const checkFetchResponse = (resp: any) => {
    let result: CheckFetchResponseResultType = {
        error: false,
        message: "",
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
        result.data = "data" in resp.data ? resp.data.data : resp.data
    }
    return result
}

export function objToQueryString(obj: any) {
    const keyValuePairs = []
    for (const key in obj) {
        keyValuePairs.push(
            encodeURIComponent(key) + "=" + encodeURIComponent(obj[key])
        )
    }
    return keyValuePairs.join("&")
}
