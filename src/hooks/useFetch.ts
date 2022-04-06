import { useCallback, useMemo } from 'react'
import camelCase from 'camelcase'
import { useDispatch, useSelector, shallowEqual } from 'react-redux'
import { apiActions } from 'redux/actions'
import { selectApiState } from 'selectors'

type FetchParametersType = {
    parameters?: (string | number)[]
    data?: any
}
export function objToQueryString(obj: any) {
    const keyValuePairs = [];
    for (const key in obj) {
      keyValuePairs.push(encodeURIComponent(key) + '=' + encodeURIComponent(obj[key]));
    }
    return keyValuePairs.join('&');
  }

export const useFetch = (endpoint: string) => {
    const dispatch = useDispatch()
    const apiState = useSelector(selectApiState, shallowEqual)
    // console.log(endpoint)
    const performFetch = useCallback(
        (data: FetchParametersType = {}) => {
            dispatch(apiActions.fetch(endpoint, data))
        },
        [endpoint, dispatch]
    )

    const response = useMemo(
        () => apiState[camelCase(endpoint)],
        [apiState, endpoint]
    )

    // console.log({ response, performFetch })

    // endpoint = endpoint.substring(1)
    // console.log(endpoint)

    // const performFetch1 = useCallback(
    //     (data: FetchParametersType = {}) => {
    //         dispatch(apiActions.fetch(endpoint, data))
    //     },
    //     [endpoint, dispatch]
    // )

    // const response1 = useMemo(
    //     () => apiState[camelCase(endpoint)],
    //     [apiState, endpoint]
    // )
    // console.log({ response1, performFetch1 })

    return { response, performFetch }
}
