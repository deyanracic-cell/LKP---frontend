import {useCallback, useMemo} from 'react'
import camelCase from 'camelcase'
import {useDispatch, useSelector, shallowEqual} from 'react-redux'
import {apiActions} from 'redux/actions'
import {selectApiState} from 'selectors'

export const useFetch = (endpoint: string) => {
    const dispatch = useDispatch()
    const apiState = useSelector(selectApiState, shallowEqual)
    
    const performFetch = useCallback((data) => {
        dispatch(apiActions.fetch(endpoint, data))
        }, [endpoint, dispatch])
        
    const response = useMemo(() => apiState[camelCase(endpoint)],
        [apiState, endpoint]);
             
    return {response, performFetch}
}