import { put, takeLatest } from "redux-saga/effects"
import {homeActions, HomeActionsType, HOME_ACTIONS} from "redux/actions"
import api from "modules/api"
import { HOME_TEST } from "modules/endpoints"


function* HomeWorker(action: HomeActionsType){
    console.log('sagas.home.HomeWorker', action)
    
    try {
        const response = yield api.fetch(HOME_TEST, [], undefined)
        console.log('sagas.home.HomeWorker.response:', response)
        const f ='Результат из саги после сабмита на форме: '+JSON.stringify(response.data)
        yield put(homeActions.setResult(f))
    } catch(e) {
        
        alert(`Error: ${e.message}`) 
    }
}

export default function* watchHome(){
    yield takeLatest(HOME_ACTIONS.SET_HOME, HomeWorker)
}

