import { combineReducers } from 'redux';
import { IRootState } from 'redux/reducers/state';
import { homeReducer } from 'redux/reducers/home';
import { apiReducer } from 'redux/reducers/api';
import { authReducer } from 'redux/reducers/auth';
import { userReducer } from 'redux/reducers/user';
import { undersupplyReducer } from 'redux/reducers/undersupply';
import { commonReducer } from 'redux/reducers/common';
import { appReducer } from './appl';
import { connectRouter } from 'connected-react-router';
import { History } from 'history'


const rootReducer = (history: History) => combineReducers<IRootState>({
    router: connectRouter(history),
    api : apiReducer,
    app : appReducer,
    home: homeReducer,
    auth: authReducer,
    user: userReducer,
<<<<<<< HEAD
    undersupply: undersupplyReducer
=======
    undersupply: undersupplyReducer,
    common: commonReducer,
>>>>>>> undersupply
});

export default rootReducer;