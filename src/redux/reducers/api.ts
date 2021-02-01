import camelCase from 'camelcase'
import { ENDPOINTS } from 'modules/endpoints'
import { ApiActionsType, API_ACTIONS } from 'redux/actions'
import { IAcc } from 'types'

function initApiState() {
    return Object.keys(ENDPOINTS).reduce((acc: IAcc, next: string) => {
        const inner = {
            data: null,
            loading: false,
            error: null
        };

        acc[camelCase(next)] = inner;

        return acc;
    }, {});
}

const INITIAL_STATE = initApiState();

export const apiReducer = (state = INITIAL_STATE, action: ApiActionsType) => {
    console.log('redusers.api.apiReducer:' , action)
    if (action.type.startsWith(API_ACTIONS.FETCH_START)) {
        console.log('redusers.api.apiReducer.API_ACTIONS.FETCH_START:' , action.type)

        const inner = camelCase(action.type.replace(API_ACTIONS.FETCH_START, ''));

        return {
            ...state,
            [inner]: {
                ...state[inner],
                loading: true,
                error: null
            }
        };
    }

    if (action.type.startsWith(API_ACTIONS.FETCH_SUCCESS)) {
        console.log('redusers.api.apiReducer.API_ACTIONS.FETCH_SUCCESS:' , action.type)

        const inner = camelCase(action.type.replace(API_ACTIONS.FETCH_SUCCESS, ''));

        return {
            ...state,
            [inner]: {
                ...state[inner],
                data: action.payload,
                loading: false,
                error: null
            }
        };
    }

    if (action.type.startsWith(API_ACTIONS.FETCH_FAILURE)) {
        const inner = camelCase(action.type.replace(API_ACTIONS.FETCH_FAILURE, ''));

        return {
            ...state,
            [inner]: {
                ...state[inner],
                loading: false,
                error: action.payload
            }
        };
    }

    return state;
}