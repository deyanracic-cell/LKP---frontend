import { API_VERSION } from './base'

export const INVOICE_INVOICES = `${API_VERSION}/invoices/documents/invoices`
export const INVOICE_INVOICE = `${API_VERSION}/invoices/documents/invoice`
export const INVOICE_REGISTERS = `${API_VERSION}/invoices/documents/registers`
export const INVOICE_REGISTER = `${API_VERSION}/invoices/documents/register`
export const INVOICE_CHECK = `${API_VERSION}/invoices/documents/check`
export const INVOICE_REGISTER_INFORMATION = `${API_VERSION}/invoices/statistic`
export const INVOICE_INVOICES_FILTERS = `${API_VERSION}/invoices/filters`
export const INVOICE_REGISTER_SAVE = `${API_VERSION}/invoices/documents/registers/save`
export const INVOICE_REGISTER_EDIT = `${API_VERSION}/invoices/documents/registers/edit`
export const INVOICE_REGISTER_DELETE = `${API_VERSION}/invoices/documents/registers/delete`
export const INVOICES_EXCEL_DOWNLOAD = `${API_VERSION}/invoices/documents/invoices/excel`

export const INVOICE_ENDPOINTS = {
    [INVOICE_INVOICES]: {
        uri: `${API_VERSION}/invoices/documents/invoices`,
        method: 'GET',
        parameters: [],
        query: [
            'supplierId',
            'dateFrom',
            'dateTo',
            'error',
            'offset',
            'limit',
            'sort',
            'firms',
            'cities',
            'stores',
            'storeFormat',
            'storages',
            'errors',
            'statuses',
            'paymentDateFrom',
            'paymentDateTo',
        ],
    },
    [INVOICES_EXCEL_DOWNLOAD]: {
        uri: INVOICES_EXCEL_DOWNLOAD,
        method: 'GET',
        parameters: [],
        query: [      
            'supplierId',
            'dateFrom',
            'dateTo',
            'error',
            'firms',
            'cities',
            'stores',
            'storeFormat',
            'storages',
            'errors',
            'statuses',
            'paymentDateFrom',
            'paymentDateTo',
        ],
    },
    [INVOICE_INVOICES_FILTERS]: {
        uri: INVOICE_INVOICES_FILTERS,
        method: 'GET',
        parameters: [],
        query: [
            'supplierId',
            'dateFrom',
            'dateTo',
            'error',
            'paymentDateFrom',
            'paymentDateTo',
        ],
    },
    [INVOICE_INVOICE]: {
        uri: `${API_VERSION}/invoices/documents/invoices`,
        method: 'GET',
        parameters: ['id'],
    },
    [INVOICE_REGISTERS]: {
        uri: `${API_VERSION}/invoices/documents/registers`,
        method: 'GET',
        parameters: [],
        query: ['supplierId', 'dateFrom', 'dateTo'],
    },
    [INVOICE_REGISTER]: {
        uri: `${API_VERSION}/invoices/documents/registers`,
        method: 'GET',
        parameters: ['id'],
    },
    [INVOICE_REGISTER_SAVE]: {
        uri: `${API_VERSION}/invoices/documents/registers`,
        method: 'POST',
        parameters: [],
    },
    [INVOICE_REGISTER_EDIT]: {
        uri: `${API_VERSION}/invoices/documents/registers`,
        method: 'PUT',
        parameters: ['id'],
    },
    [INVOICE_REGISTER_DELETE]: {
        uri: `${API_VERSION}/invoices/documents/registers`,
        method: 'DELETE',
        parameters: ['id'],
    },
    [INVOICE_REGISTER_INFORMATION]: {
        uri: INVOICE_REGISTER_INFORMATION,
        method: 'GET',
        parameters: [],
        query: ['supplierId'],
    },
    [INVOICE_CHECK]: {
        uri: INVOICE_CHECK,
        method: 'GET',
        parameters: ['registerId'],
        query: ['invoicesId'],
    },
}
