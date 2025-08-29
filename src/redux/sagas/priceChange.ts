import { put, takeLatest } from "redux-saga/effects"
import { openNotification } from "modules/common"
import {
    PRICE_CHANGE_ACTIONS,
    priceChangeActions,
    PriceChangeActionsType,
} from "redux/actions"

function* SetViewApplicationAdd(action: PriceChangeActionsType) {
    try {
        const view = action.payload as boolean
        if (!view) {
            yield put(priceChangeActions.setEditApplicationID([""]))
        }
    } catch (error) {
        openNotification("error", "Ошибка", `${error}`)
    }
}

export default function* watchPriceChange() {
    yield takeLatest(
        PRICE_CHANGE_ACTIONS.SET_VIEW_APPLICATION_ADD,
        SetViewApplicationAdd
    )
}
