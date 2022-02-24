import { API_VERSION } from './base'

export const BANNERS = `${API_VERSION}/banners`
export const COMMON_SUPPLIERS = `${API_VERSION}/comm/core/user/suppliers`
export const COMMON_SHOPS = `${API_VERSION}/comm/core/shops`
export const COMMON_SEGMENTS = `${API_VERSION}/comm/core/segments`
export const AVAILABLE_SHOPS = `${API_VERSION}/comm/available_shops`
export const AVAILABLE_WARES_GROUPS = `${API_VERSION}/comm/available_wares_groups`
export const AVAILABLE_PRODUCERS = `${API_VERSION}/comm/available_producers`
export const AVAILABLE_TEMP_MODES = `${API_VERSION}/comm/available_temp_modes`
export const DOCUMENTS = `${API_VERSION}/documents`

export const COMMON_ENDPOINTS = {
    //---------------------------------------------------------
    //Banners
    [BANNERS]: {
        uri: BANNERS,
        method: 'GET',
        parameters: [],
    },
    //---------------------------------------------------------
    //DOCUMENTS
    [DOCUMENTS]: {
        uri: DOCUMENTS,
        method: 'GET',
        parameters: ['codeDocument'],
    },
    //---------------------------------------------------------
    //Common
    [COMMON_SUPPLIERS]: {
        uri: COMMON_SUPPLIERS,
        method: 'GET',
        parameters: [],
    },
    [COMMON_SHOPS]: {
        uri: COMMON_SHOPS,
        method: 'GET',
        parameters: [],
    },
    [COMMON_SEGMENTS]: {
        uri: COMMON_SEGMENTS,
        method: 'GET',
        parameters: [],
    },
    [AVAILABLE_SHOPS]: {
        uri: AVAILABLE_SHOPS,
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
}
