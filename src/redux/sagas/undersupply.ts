import { put, takeLatest } from "redux-saga/effects"
import {undersupplyActions, UndersupplyActionsType, UNDERSUPPLY_ACTIONS} from "redux/actions"
import api from "modules/api"
import { UNDERSUPPLY_TABLE_CONTENT } from "modules/endpoints"


function* TableContentWorker(action: UndersupplyActionsType){
    try {
        const response = yield api.fetch(UNDERSUPPLY_TABLE_CONTENT, ['224', 'undersupply'])
        yield put(undersupplyActions.loadTableContent(response.data))
    } catch(e) {
        alert(`Error: ${e.message}`)
    }
}

export default function* watchUndersupply(){
    yield takeLatest(UNDERSUPPLY_ACTIONS.GET_TABLE_CONTENT, TableContentWorker)
}

