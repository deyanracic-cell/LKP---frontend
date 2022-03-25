import { InferActionsTypes } from 'redux/store'
import {
    IPeriod, IInvoice, IRegister, IInvoicesFilters, IRegisterItemsData
} from 'types'

export enum INVOICES_ACTIONS {
    // CHANGE_PERIOD = 'LKP/SCHEDULE_DELIVERY/CHANGE_PERIOD',
    SET_PERIOD = 'LKP/INVOICES/SET_PERIOD',
    LOADING_INVOICES = 'LKP/INVOICES/LOADING_INVOICES',
    LOADING_INVOICE = 'LKP/INVOICES/LOADING_INVOICE',
    SET_INVOICES = 'LKP/INVOICES/SET_INVOICES',
    GET_INVOICE_DATA = 'LKP/INVOICES/SET_INVOICE_DATA',
    LOAD_INVOICE_DATA = 'LKP/INVOICES/LOAD_INVOICE_DATA',
    SET_REGISTERS = 'LKP/INVOICES/SET_REGISTERS',
    GET_REGISTER_DATA = 'LKP/INVOICES/GET_REGISTER_DATA',
    LOAD_REGISTER_DATA = 'LKP/INVOICES/LOAD_REGISTER_DATA',
    LOADING_REGISTERS = 'LKP/INVOICES/LOADING_REGISTERS',
    LOADING_REGISTER = 'LKP/INVOICES/LOADING_REGISTER',
    RE_LOADING_INVOICES = 'LKP/INVOICES/RE_LOADING_INVOICES',
    RE_LOADING_REGISTERS = 'LKP/INVOICES/RE_LOADING_REGISTERS',
    SHOW_INVOICE_DATA = 'LKP/INVOICES/SHOW_INVOICE_DATA',
    SHOW_REGISTER_DATA = 'LKP/INVOICES/SHOW_REGISTER_DATA',
    SET_ERRORS_CHK = 'LKP/INVOICES/SET_ERRORS_CHK',
    SET_INVOICES_FILTERS = 'LKP/INVOICES/SET_INVOICES_FILTERS',
    SET_INVOICES_FILTERS_LOADING = 'LKP/INVOICES/SET_INVOICES_FILTERS_LOADING',
    CREATE_REGISTER = 'LKP/INVOICES/CREATE_REGISTER',
    LOAD_NEW_REGISTER_DATA = 'LKP/INVOICES/LOAD_NEW_REGISTER_DATA',
}    

export const invoicesActions = {
    setPeriod: (payload: IPeriod) =>
        ({
            type: INVOICES_ACTIONS.SET_PERIOD,
            payload,
        } as const),
    loadingInvoices: (payload: boolean) =>
        ({
            type: INVOICES_ACTIONS.LOADING_INVOICES,
            payload,
        } as const),
    loadingInvoice: (payload: boolean) =>
        ({
            type: INVOICES_ACTIONS.LOADING_INVOICE,
            payload,
        } as const),
    setInvoices: (payload: IInvoice[]) =>
        ({
            type: INVOICES_ACTIONS.SET_INVOICES,
            payload,
        } as const),
    getInvoiceData: (payload: any) =>
        ({
            type: INVOICES_ACTIONS.GET_INVOICE_DATA,
            payload,
        } as const),
    loadInvoiceData: (payload: IInvoice | null) =>
        ({
            type: INVOICES_ACTIONS.LOAD_INVOICE_DATA,
            payload,
        } as const),
    setRegisters: (payload: IRegister[]) =>
        ({
            type: INVOICES_ACTIONS.SET_REGISTERS,
            payload,
        } as const),
    getRegisterData: (payload: any) =>
        ({
            type: INVOICES_ACTIONS.GET_REGISTER_DATA,
            payload,
        } as const),
    loadRegisterData: (payload: IRegister | null) =>
        ({
            type: INVOICES_ACTIONS.LOAD_REGISTER_DATA,
            payload,
        } as const),
    loadingRegisters: (payload: boolean) =>
        ({
            type: INVOICES_ACTIONS.LOADING_REGISTERS,
            payload,
        } as const),
    loadingRegister: (payload: boolean) =>
        ({
            type: INVOICES_ACTIONS.LOADING_REGISTER,
            payload,
        } as const),
    reLoadInvoices: (payload: boolean) =>
        ({
            type: INVOICES_ACTIONS.RE_LOADING_INVOICES,
            payload,
        } as const),
    reLoadRegisters: (payload: boolean) =>
        ({
            type: INVOICES_ACTIONS.RE_LOADING_REGISTERS,
            payload,
        } as const),
    showInvoiceData: (payload: boolean) =>
        ({
            type: INVOICES_ACTIONS.SHOW_INVOICE_DATA,
            payload,
        } as const),
    showRegisterData: (payload: boolean) =>
        ({
            type: INVOICES_ACTIONS.SHOW_REGISTER_DATA,
            payload,
        } as const),
    setErrorsChk: (payload: boolean) =>
        ({
            type: INVOICES_ACTIONS.SET_ERRORS_CHK,
            payload,
        } as const),
    setInvoicesFiltersLoading: (payload: boolean) =>
        ({
            type: INVOICES_ACTIONS.SET_INVOICES_FILTERS_LOADING,
            payload,
        } as const),
    setInvoicesFilters: (payload: IInvoicesFilters) =>
        ({
            type: INVOICES_ACTIONS.SET_INVOICES_FILTERS,
            payload,
        } as const),
    loadNewRegisterData: (payload: IRegisterItemsData[]) =>
        ({
            type: INVOICES_ACTIONS.LOAD_NEW_REGISTER_DATA,
            payload,
        } as const),
    createRegister: (payload: boolean) =>
        ({
            type: INVOICES_ACTIONS.CREATE_REGISTER,
            payload,
        } as const),
}

export type InvoicesActionsType = InferActionsTypes<
    typeof invoicesActions
>
