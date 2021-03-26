import { useCallback, useMemo } from 'react'
import camelCase from 'camelcase'
import { useDispatch, useSelector, shallowEqual } from 'react-redux'
import { apiActions } from 'redux/actions'
import { selectApiState } from 'selectors'

type FetchParametersType = {
    parameters?: (string | number)[]
    data?: any
}

export const useFetch = (endpoint: string) => {
    const dispatch = useDispatch()
    const apiState = useSelector(selectApiState, shallowEqual)

    const performFetch = useCallback(
        (data: FetchParametersType = {}) => {
            dispatch(apiActions.fetch(endpoint, data))
        },
        [endpoint, dispatch]
    )

    const response = useMemo(() => apiState[camelCase(endpoint)], [
        apiState,
        endpoint,
    ])

    return { response, performFetch }
}
