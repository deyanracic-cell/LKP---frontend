import { API_VERSION } from './base'

export const SCHEDULE_DELIVERY_TABLE = `${API_VERSION}/schedule_delivery/comm`
export const SCHEDULE_CONDITIONS_TABLE = `${API_VERSION}/schedule_delivery/conditions`
export const SCHEDULE_APPLICATIONS_TABLE = `${API_VERSION}/schedule_delivery/applications`
export const SCHEDULE_APPLICATION_DATA = `${API_VERSION}/schedule_delivery/application`
export const SCHEDULE_APPLICATION_INFO_DATA = `${API_VERSION}/schedule_delivery/application_info`
export const SCHEDULE_APPLICATIONS_STATUS = `${API_VERSION}/schedule_delivery/application_status`
export const SCHEDULE_APPLICATIONS_FROM = `${API_VERSION}/schedule_delivery/application_from`
export const SCHEDULE_APPLICATION_ADD = `${API_VERSION}/schedule_delivery/application_add`
export const SCHEDULE_APPLICATION_SEND = `${API_VERSION}/schedule_delivery/application_send`
export const SCHEDULE_AVAILABLE_SENDING = `${API_VERSION}/schedule_delivery/available_sending`
export const SCHEDULE_APPLICATIONS_INFORMATION_SUPPLIER = `${API_VERSION}/schedule_delivery/applications/statistics/supplier`
export const SCHEDULE_APPLICATION_CHANGE_APPROVAL = `${API_VERSION}/schedule_delivery/application_change_approval`
export const SCHEDULE_APPLICATION_DELETE = `${API_VERSION}/schedule_delivery/application_delete`
export const SCHEDULE_EXCEL_DOWNLOAD = `${API_VERSION}/schedule_delivery/excel/comm`
export const SCHEDULE_CONDITIONS_EXCEL_DOWNLOAD = `${API_VERSION}/schedule_delivery/excel/conditions`
export const SCHEDULE_DELIVERY_SETTINGS = `${API_VERSION}/schedule_delivery/settings`
export const SCHEDULE_DELIVERY_SETTINGS_EDIT = `${API_VERSION}/schedule_delivery/settings/edit`
export const SCHEDULE_DELIVERY_CANCEL = `${API_VERSION}/schedule_delivery/applications/conditions/delete`
export const SCHEDULE_POSSIBLE_OPTIONS = `${API_VERSION}/schedule_delivery/possible_options`
export const SCHEDULE_APPLICATION_PREVIEW = `${API_VERSION}/schedule_delivery/application/preview`
export const SCHEDULE_DELIVERY_TEMPORARY_PERIOD= `${API_VERSION}/schedule_delivery/temporary_period`

export const SCHEDULE_ENDPOINTS = {
    [SCHEDULE_DELIVERY_TABLE]: {
        uri: SCHEDULE_DELIVERY_TABLE,
        method: 'GET',
        parameters: ['supplierCode', 'dateFrom', 'dateTo', 'stores'],
    },
    [SCHEDULE_CONDITIONS_TABLE]: {
        uri: SCHEDULE_CONDITIONS_TABLE,
        method: 'GET',
        parameters: ['login', 'supplierCode', 'stores'],
    },
    [SCHEDULE_APPLICATIONS_TABLE]: {
        uri: SCHEDULE_APPLICATIONS_TABLE,
        method: 'GET',
        parameters: [
            'supplierCode',
            'userUuid',
            'dateFrom',
            'dateTo',
            'stores',
            'status',
            'from',
        ],
    },
    [SCHEDULE_APPLICATION_DATA]: {
        uri: SCHEDULE_APPLICATION_DATA,
        method: 'GET',
        parameters: ['sdApplicationId'],
    },
    [SCHEDULE_APPLICATION_INFO_DATA]: {
        uri: SCHEDULE_APPLICATION_INFO_DATA,
        method: 'GET',
        parameters: ['supplierCode', 'userUuid', 'sdApplicationId'],
    },
    [SCHEDULE_APPLICATIONS_STATUS]: {
        uri: SCHEDULE_APPLICATIONS_STATUS,
        method: 'GET',
        parameters: [],
    },
    [SCHEDULE_APPLICATIONS_FROM]: {
        uri: SCHEDULE_APPLICATIONS_FROM,
        method: 'GET',
        parameters: ['supplierCode'],
    },
    [SCHEDULE_APPLICATION_ADD]: {
        uri: SCHEDULE_APPLICATION_ADD,
        method: 'POST',
        parameters: [],
    },
    [SCHEDULE_APPLICATION_PREVIEW]: {
        uri: SCHEDULE_APPLICATION_PREVIEW,
        method: 'POST',
        parameters: [],
    },
    [SCHEDULE_APPLICATION_SEND]: {
        uri: SCHEDULE_APPLICATION_SEND,
        method: 'POST',
        parameters: [],
    },
    [SCHEDULE_AVAILABLE_SENDING]: {
        uri: SCHEDULE_AVAILABLE_SENDING,
        method: 'GET',
        parameters: ['supplierCode'],
    },
    [SCHEDULE_POSSIBLE_OPTIONS]: {
        uri: SCHEDULE_POSSIBLE_OPTIONS,
        method: 'GET',
        parameters: ['supplierCode'],
    },
    [SCHEDULE_APPLICATIONS_INFORMATION_SUPPLIER]: {
        uri: SCHEDULE_APPLICATIONS_INFORMATION_SUPPLIER,
        method: 'GET',
        parameters: ['supplierCode'],
    },
    [SCHEDULE_APPLICATION_CHANGE_APPROVAL]: {
        uri: SCHEDULE_APPLICATION_CHANGE_APPROVAL,
        method: 'POST',
        parameters: [],
    },
    [SCHEDULE_APPLICATION_DELETE]: {
        uri: SCHEDULE_APPLICATION_DELETE,
        method: 'POST',
        parameters: [],
    },
    [SCHEDULE_EXCEL_DOWNLOAD]: {
        uri: SCHEDULE_EXCEL_DOWNLOAD,
        method: 'GET',
        parameters: ['supplierCode', 'dateFrom', 'dateTo', 'stores'],
    },
    [SCHEDULE_CONDITIONS_EXCEL_DOWNLOAD]: {
        uri: SCHEDULE_CONDITIONS_EXCEL_DOWNLOAD,
        method: 'GET',
        parameters: ['login', 'supplierCode', 'stores'],
    },
    [SCHEDULE_DELIVERY_SETTINGS]: {
        uri: SCHEDULE_DELIVERY_SETTINGS,
        method: 'GET',
        parameters: ['login'],
    },
    [SCHEDULE_DELIVERY_SETTINGS_EDIT]: {
        uri: SCHEDULE_DELIVERY_SETTINGS_EDIT,
        method: 'POST',
        parameters: [],
    },
    [SCHEDULE_DELIVERY_CANCEL]: {
        uri: SCHEDULE_DELIVERY_CANCEL,
        method: 'POST',
        parameters: [],
    },
    [SCHEDULE_DELIVERY_TEMPORARY_PERIOD]: {
        uri: SCHEDULE_DELIVERY_TEMPORARY_PERIOD,
        method: 'GET',
        parameters: [],
    },
}
