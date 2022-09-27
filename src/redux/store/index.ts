import createSagaMiddleware from 'redux-saga'
import rootReducer from "redux/reducers"
import rootSaga from 'redux/sagas'
import { configureStore } from "@reduxjs/toolkit"
import { newApi } from "services"
import { undersupplyApi } from 'api/undersupply/api'

export type InferActionsTypes<T> = T extends { [keys: string]: (...args: any[]) => infer U } ? U : never


const sagaMiddleware = createSagaMiddleware()
const store = configureStore({
    reducer: rootReducer(),
    middleware: (getDefaultMiddleware) => getDefaultMiddleware({
        serializableCheck: false,
      }).concat([sagaMiddleware, newApi.middleware, undersupplyApi.middleware])
      // .concat(newApi.middleware),
  })

sagaMiddleware.run(rootSaga)

export default store