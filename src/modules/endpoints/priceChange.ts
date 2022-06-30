import { API_VERSION } from './base'

export const APPLICATIONS_GET = `${API_VERSION}/price_change/applications`
export const WARES_GROUPS_GET = `${API_VERSION}/price_change/wares_groups`
export const EXCEL_PRICE_DOWNLOAD = `${API_VERSION}/price_change/excel`
export const WARES_LIST_GET = `${API_VERSION}/price_change/wares_list`
export const FORMATS_GET = `${API_VERSION}/price_change/formats`
export const ADD_PRICE_CHANGE_APPLICATION = `${API_VERSION}/price_change/application/post`
export const WARES_PRICE_HISTORY = `${API_VERSION}/price_change/wares/history`
export const APPLICATION_GET = `${API_VERSION}/price_change/application/get`
export const EXCEL_UPLOAD = `${API_VERSION}/price_change/application/excel/upload`

export const PRICE_CHANGE_ENDPOINTS = {
    [APPLICATIONS_GET]: {
        uri: APPLICATIONS_GET,
        method: 'GET',
        parameters: ['supplierId'],
    },
    [WARES_GROUPS_GET]: {
        uri: WARES_GROUPS_GET,
        method: 'GET',
        parameters: ['supplierId'],
        query: ['waresGroupDisabled']
    },
    [EXCEL_PRICE_DOWNLOAD]: {
        uri: EXCEL_PRICE_DOWNLOAD,
        method: 'GET',
        parameters: ['supplierId', 'waresGroup'],
    },
    [WARES_LIST_GET]: {
        uri: WARES_LIST_GET,
        method: 'GET',
        parameters: ['supplierId', 'waresGroup'],
        query: [ 'activity'],
    },
    [FORMATS_GET]: {
        uri: FORMATS_GET,
        method: 'GET',
        parameters: [],
    },
    [ADD_PRICE_CHANGE_APPLICATION]: {
        uri: `${API_VERSION}/price_change/application`,
        method: 'POST',
        parameters: [],
    },
    [WARES_PRICE_HISTORY]: {
        uri: WARES_PRICE_HISTORY,
        method: 'GET',
        parameters: ['supplierId', 'wares'],
    },
    [APPLICATION_GET]: {
        uri: `${API_VERSION}/price_change/application`,
        method: 'GET',
        parameters: ['applicationId'],
        query: [ 'activity'],
    },
    [EXCEL_UPLOAD]: {
        uri: EXCEL_UPLOAD,
        method: 'GET',
        parameters: ['supplierId', 'waresGroup'],
        query: ['applicationId', 'data']
    },
}