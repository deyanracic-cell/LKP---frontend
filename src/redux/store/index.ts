import { createStore, applyMiddleware, compose } from "redux"
import createSagaMiddleware from 'redux-saga'
import { createBrowserHistory,  } from 'history'
import rootReducer from "redux/reducers"
import rootSaga from 'redux/sagas'
import { routerMiddleware } from "connected-react-router"

export const history = createBrowserHistory()
export type InferActionsTypes<T> = T extends { [keys: string]: (...args: any[]) => infer U } ? U : never


const sagaMiddleware = createSagaMiddleware()
const composeEnhancers =
    (window && (window as any).__REDUX_DEVTOOLS_EXTENSION_COMPOSE__) || compose
const enhancer = composeEnhancers(
    applyMiddleware(sagaMiddleware, routerMiddleware(history))
);
const store = createStore(rootReducer(history), enhancer)

sagaMiddleware.run(rootSaga)

export default store