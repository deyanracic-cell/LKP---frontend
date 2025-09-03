/* eslint-disable */

// import { useCallback, useMemo } from 'react'
import camelCase from 'camelcase';
// import { useDispatch, useSelector, shallowEqual } from 'react-redux'
// import { apiActions } from 'redux/actions'
// import { selectApiState } from 'selectors'

// export function objToQueryString(obj: any) {
//     const keyValuePairs = [];
//     for (const key in obj) {
//       keyValuePairs.push(encodeURIComponent(key) + '=' + encodeURIComponent(obj[key]));
//     }
//     return keyValuePairs.join('&');
//   }

//UPDATED to RTK Query

// type FetchParametersType = {
//     parameters?: { [key: string]: any; }
//     query?: { [key: string]: any; }
//     data?: any
// }
// export const useFetch = (endpoint: string) => {
//     const dispatch = useDispatch()
//     const apiState = useSelector(selectApiState, shallowEqual)
//     // console.log(endpoint)
//     const performFetch = useCallback(
//         (data: FetchParametersType = {}) => {
//             dispatch(apiActions.fetch(endpoint, data))
//         },
//         [endpoint, dispatch]
//     )

//     const response = useMemo(
//         () => apiState[camelCase(endpoint)],
//         [apiState, endpoint]
//     )

//     return { response, performFetch }
// }
