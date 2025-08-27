/* eslint-disable */

import createSagaMiddleware from "redux-saga"
import rootReducer from "redux/reducers"
import rootSaga from "redux/sagas"
import {
    configureStore,
    isFulfilled,
    isRejectedWithValue,
    Middleware,
    MiddlewareAPI,
} from "@reduxjs/toolkit"
import { checkFetchErrorMessage, openNotification } from "modules/common"
import { useDispatch } from "react-redux"
import { apiSlice } from "api/apiSlice"
import { checkErrorToShowNotification } from "utils/checkErrorToShowNotification"

export type InferActionsTypes<T> = T extends {
    [keys: string]: (...args: any[]) => infer U
}
    ? U
    : never

export const rtkQueryErrorLogger: Middleware =
    (api: MiddlewareAPI) => (next) => (action) => {
        const isShowNotification = checkErrorToShowNotification(
            action,
            action?.meta?.arg?.endpointName
        )

        // RTK Query uses `createAsyncThunk` from redux-toolkit under the hood, so we're able to utilize these matchers!
        if (isRejectedWithValue(action) && isShowNotification) {
            openNotification(
                "error",
                "Ошибка",
                checkFetchErrorMessage(action.payload)
            )
        } else if (
            isFulfilled(action) &&
            "payload" in action &&
            typeof action.payload === "object" &&
            "resultCode" in action.payload &&
            action.payload.resultCode === 1
        ) {
            openNotification(
                "error",
                "Ошибка",
                checkFetchErrorMessage(action.payload.messages[0])
            )
        }

        return next(action)
    }
const sagaMiddleware = createSagaMiddleware()
const store = configureStore({
    reducer: rootReducer(),
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: false,
        }).concat([sagaMiddleware, apiSlice.middleware, rtkQueryErrorLogger]),
})

sagaMiddleware.run(rootSaga)

export type AppDispatch = typeof store.dispatch
export const useAppDispatch: () => AppDispatch = useDispatch // Export a hook that can be reused to resolve types

export default store
