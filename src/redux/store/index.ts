import createSagaMiddleware from 'redux-saga'
import rootReducer from "redux/reducers"
import rootSaga from 'redux/sagas'
import { configureStore, isFulfilled, isRejectedWithValue, Middleware, MiddlewareAPI } from "@reduxjs/toolkit"
import { undersupplyApi } from 'api/undersupply/api'
import { checkFetchErrorMessage, openNotification } from 'modules/common'
import { useDispatch } from 'react-redux'
import { scheduleDeliveryApi } from 'api/scheduleDelivery/api'
import { invoiceApi } from 'api/invoice/api'
import { priceChangeApi } from 'api/priceChange/api'
import { commonApi } from 'api/common/api'

export type InferActionsTypes<T> = T extends { [keys: string]: (...args: any[]) => infer U } ? U : never


export const rtkQueryErrorLogger: Middleware =
  (api: MiddlewareAPI) => (next) => (action) => {
    // RTK Query uses `createAsyncThunk` from redux-toolkit under the hood, so we're able to utilize these matchers!
    if (isRejectedWithValue(action)) {
      openNotification('error','Ошибка',checkFetchErrorMessage(action.payload))
    }
    else if(isFulfilled(action) && action.payload.resultCode === 1){
      openNotification('error','Ошибка',checkFetchErrorMessage(action.payload.messages[0]))
    }

    return next(action)
  }
const sagaMiddleware = createSagaMiddleware()
const store = configureStore({
    reducer: rootReducer(),
    middleware: (getDefaultMiddleware) => getDefaultMiddleware({
        serializableCheck: false,
      }).concat([sagaMiddleware, undersupplyApi.middleware, scheduleDeliveryApi.middleware, invoiceApi.middleware, priceChangeApi.middleware,commonApi.middleware, rtkQueryErrorLogger])
  })

sagaMiddleware.run(rootSaga)

export type AppDispatch = typeof store.dispatch
export const useAppDispatch: () => AppDispatch = useDispatch // Export a hook that can be reused to resolve types


export default store