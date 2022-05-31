import { combineReducers } from 'redux'
import { IRootState } from 'redux/reducers/state'
import { mainReducer } from 'redux/reducers/main'
import { apiReducer } from 'redux/reducers/api'
import { authReducer } from 'redux/reducers/auth'
import { userReducer } from 'redux/reducers/user'
import { undersupplyReducer } from 'redux/reducers/undersupply'
import { commonReducer } from 'redux/reducers/common'
import { servicesReducer } from 'redux/reducers/services'
import { appReducer } from './appl'
import { connectRouter } from 'connected-react-router'
import { History } from 'history'
import { scheduleReducer } from 'redux/reducers/scheduledelivery'
import { invoicesReducer } from './invoices'
import { priceChangeReducer } from './priceChange'

const rootReducer = (history: History) =>
    combineReducers<IRootState>({
        router: connectRouter(history),
        api: apiReducer,
        app: appReducer,
        main: mainReducer,
        auth: authReducer,
        user: userReducer,
        undersupply: undersupplyReducer,
        common: commonReducer,
        services: servicesReducer,
        schedule: scheduleReducer,
        invoices: invoicesReducer,
        priceChange: priceChangeReducer,
    })

export default rootReducer
