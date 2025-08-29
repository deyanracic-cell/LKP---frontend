/* eslint-disable */

import { API_ACTIONS } from 'redux/actions';

export interface IApi {
    state: any;
    action: API_ACTIONS;
}

export interface IAcc {
    [key: string]: any;
}

export interface IEndpoint {
    uri: string;
    method: string;
    parameters: string[];
    query?: string[];
}

export interface IEndpoints {
    [key: string]: IEndpoint;
}

export type OnUnauthorized = () => void;

export interface ICustomApiError {
    data?: {
        services_status?: string;
        cities_status?: string;
        overall_status?: string;
        [key: string]: any;
    };
    message?: string;
    detail?: string;
    messages?: string[];
}
