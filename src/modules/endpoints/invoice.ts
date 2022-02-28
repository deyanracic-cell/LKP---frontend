import { API_VERSION } from './base'

export const INVOICE_INVOICES = `${API_VERSION}/invoices`
export const INVOICE_INVOICE = `${API_VERSION}/invoices`
export const INVOICE_REGISTERS = `${API_VERSION}/invoices/register`
export const INVOICE_REGISTER = `${API_VERSION}/invoices/register`
export const INVOICE_REGISTER_ADD_EDIT = `${API_VERSION}/invoices/register`
export const INVOICE_REGISTER_DELETE = `${API_VERSION}/invoices/register`
export const INVOICE_REGISTER_SEND = `${API_VERSION}/register/send`
export const INVOICE_REGISTER_INFORMATION = `${API_VERSION}/register/statistic`

export const INVOICE_ENDPOINTS = {
    [INVOICE_INVOICES]: {
        uri: INVOICE_INVOICES,
        method: 'GET',
        parameters: [],
    },
    [INVOICE_INVOICE]: {
        uri: INVOICE_INVOICE,
        method: 'GET',
        parameters: ['id'],
    },
    [INVOICE_REGISTERS]: {
        uri: INVOICE_REGISTERS,
        method: 'GET',
        parameters: [],
    },
    [INVOICE_REGISTER]: {
        uri: INVOICE_REGISTER,
        method: 'GET',
        parameters: ['id'],
    },
    [INVOICE_REGISTER_ADD_EDIT]: {
        uri: INVOICE_REGISTER_ADD_EDIT,
        method: 'POST',
        parameters: [],
    },
    [INVOICE_REGISTER_DELETE]: {
        uri: INVOICE_REGISTER_DELETE,
        method: 'DELETE',
        parameters: ['id'],
    },
    [INVOICE_REGISTER_SEND]: {
        uri: INVOICE_REGISTER_SEND,
        method: 'POST',
        parameters: [],
    },
    [INVOICE_REGISTER_INFORMATION]: {
        uri: INVOICE_REGISTER_INFORMATION,
        method: 'GET',
        parameters: ['supplierCode'],
    },
}
