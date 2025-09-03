import { API_VERSION } from './base';

export const COMMON_STORES = `${API_VERSION}/comm/core/stores`;
export const COMMON_SEGMENTS = `${API_VERSION}/comm/core/segments`;
export const AVAILABLE_STORES = `${API_VERSION}/comm/available_stores`;
export const AVAILABLE_WARES_GROUPS = `${API_VERSION}/comm/available_wares_groups`;
export const AVAILABLE_PRODUCERS = `${API_VERSION}/comm/available_producers`;
export const AVAILABLE_TEMP_MODES = `${API_VERSION}/comm/available_temp_modes`;
export const SET_CURRENT_SUPPLIER = `${API_VERSION}/comm/user/set_current_supplier`;

export const COMMON_ENDPOINTS = {
    [COMMON_STORES]: {
        uri: COMMON_STORES,
        method: 'GET',
        parameters: [],
    },
    [COMMON_SEGMENTS]: {
        uri: COMMON_SEGMENTS,
        method: 'GET',
        parameters: [],
    },
    [AVAILABLE_STORES]: {
        uri: AVAILABLE_STORES,
        method: 'GET',
        parameters: ['supplierCode'],
    },
    [AVAILABLE_WARES_GROUPS]: {
        uri: AVAILABLE_WARES_GROUPS,
        method: 'GET',
        parameters: ['supplierCode'],
    },
    [AVAILABLE_PRODUCERS]: {
        uri: AVAILABLE_PRODUCERS,
        method: 'GET',
        parameters: ['supplierCode'],
    },
    [AVAILABLE_TEMP_MODES]: {
        uri: AVAILABLE_TEMP_MODES,
        method: 'GET',
        parameters: ['supplierCode'],
    },
    [SET_CURRENT_SUPPLIER]: {
        uri: SET_CURRENT_SUPPLIER,
        method: 'POST',
        parameters: [],
    },
};
