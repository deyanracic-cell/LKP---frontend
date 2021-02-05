import {useCallback, useMemo} from 'react'
import camelCase from 'camelcase'
import {useDispatch, useSelector, shallowEqual} from 'react-redux'
import {apiActions} from 'redux/actions'
import {selectApiState} from 'selectors'

export const useFetch = (endpoint: string) => {
    console.log('hooks.useFetch.useFetch', endpoint)
    const dispatch = useDispatch()
    const apiState = useSelector(selectApiState, shallowEqual)
    console.log('hooks.useFetch.useFetch.apiState:', apiState)
    
    const performFetch = useCallback((data) => {

        console.log('hooks.useFetch.useFetch.performFetch = useCallback (', endpoint, data, ')')

        dispatch(apiActions.fetch(endpoint, data))

        console.log('hooks.useFetch.useFetch.performFetch = useCallback.dispatch.endpoint:', endpoint)

        }, [endpoint, dispatch])
        
    const response = useMemo(() => apiState[camelCase(endpoint)],
        [apiState, endpoint]);

    console.log('hooks.useFetch.useFetch.response - ', response)
        
    return {response, performFetch}
}