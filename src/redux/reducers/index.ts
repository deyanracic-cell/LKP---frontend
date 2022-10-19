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
import { scheduleReducer } from 'redux/reducers/scheduledelivery'
import { invoicesReducer } from './invoices'
import { priceChangeReducer } from './priceChange'
import { undersupplyApi } from 'api/undersupply/api'
import { scheduleDeliveryApi } from 'api/scheduleDelivery/api'
import { priceChangeApi } from 'api/priceChange/api'
import { invoiceApi } from 'api/invoice/api'
import { commonApi } from 'api/common/api'

const rootReducer = () =>
    combineReducers<IRootState>({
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
        undersupplyApi: undersupplyApi.reducer,
        scheduleDeliveryApi: scheduleDeliveryApi.reducer,
        invoiceApi: invoiceApi.reducer,
        priceChangeApi: priceChangeApi.reducer,
        commonApi: commonApi.reducer,
        priceChange: priceChangeReducer,
    })

export default rootReducer
