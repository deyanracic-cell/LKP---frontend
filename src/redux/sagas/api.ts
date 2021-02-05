import {takeEvery, put} from 'redux-saga/effects'
import api from 'modules/api'
import {apiActions, API_ACTIONS} from 'redux/actions'

export function* onApiLoad({payload, type}: any) {
    
    console.log('sagas.api.onApiLoad (', payload, ', ' ,type, ')')
    const actionType: string = type.replace(API_ACTIONS.FETCH_START, '').toLowerCase()
    try {    
        console.log('sagas.api.onApiLoad.try - ', actionType) 
        const response = yield api.fetch(actionType, [], payload)
        
        console.log('sagas.api.onApiLoad.fetchSuccess - ',response)
        yield put(apiActions.fetchSuccess(actionType, response))
    } catch(e) {
        yield put(apiActions.fetchFailure(actionType, e))
    }
}

export default function* watchApiLoad() {
    yield takeEvery((action: any) => action.type.startsWith(API_ACTIONS.FETCH_START), onApiLoad)
}