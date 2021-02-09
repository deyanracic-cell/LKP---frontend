import { combineReducers } from 'redux';
// @ts-ignore
import { routerReducer } from 'react-router-redux';
import { IRootState } from 'redux/reducers/state';
import { homeReducer } from 'redux/reducers/home';
import { apiReducer } from 'redux/reducers/api';
import { authReducer } from 'redux/reducers/auth';
import { userReducer } from 'redux/reducers/user';
import { undersupplyReducer } from 'redux/reducers/undersupply';
import { commonReducer } from 'redux/reducers/common';
import { appReducer } from './appl';

const rootReducer = combineReducers<IRootState>({
    router: routerReducer,
    api : apiReducer,
    app : appReducer,
    home: homeReducer,
    auth: authReducer,
    user: userReducer,
    undersupply: undersupplyReducer,
    common: commonReducer,
});

export default rootReducer;