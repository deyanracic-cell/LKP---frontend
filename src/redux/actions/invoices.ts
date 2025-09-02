/* eslint-disable */

import { IInvoicesResponse, IRegisterItemsData } from 'api/invoice/types';
import { InferActionsTypes } from 'redux/store';
import { IPeriod, IInvoicesTableFilters, IPeriodString } from 'types';

export enum INVOICES_ACTIONS {
    SET_PERIOD = 'LKP/INVOICES/SET_PERIOD',
    SET_PAYMENT_PERIOD = 'LKP/INVOICES/SET_PAYMENT_PERIOD',
    LOADING_COMMON = 'LKP/INVOICES/LOADING_COMMON',
    LOADING_INVOICES = 'LKP/INVOICES/LOADING_INVOICES',
    SET_INVOICES = 'LKP/INVOICES/SET_INVOICES',
    LOADING_REGISTERS = 'LKP/INVOICES/LOADING_REGISTERS',
    LOADING_REGISTER = 'LKP/INVOICES/LOADING_REGISTER',
    RE_LOADING_INVOICES = 'LKP/INVOICES/RE_LOADING_INVOICES',
    RE_LOADING_REGISTERS = 'LKP/INVOICES/RE_LOADING_REGISTERS',
    SHOW_INVOICE_DATA = 'LKP/INVOICES/SHOW_INVOICE_DATA',
    SHOW_MODAL_INVOICE_DATA = 'LKP/INVOICES/SHOW_MODAL_INVOICE_DATA',
    SHOW_REGISTER_DATA = 'LKP/INVOICES/SHOW_REGISTER_DATA',
    SET_ERRORS_CHK = 'LKP/INVOICES/SET_ERRORS_CHK',
    CREATE_REGISTER = 'LKP/INVOICES/CREATE_REGISTER',
    EDIT_REGISTER = 'LKP/INVOICES/EDIT_REGISTER',
    LOAD_NEW_REGISTER_DATA = 'LKP/INVOICES/LOAD_NEW_REGISTER_DATA',
    ADD_NEW_REGISTER_DATA = 'LKP/INVOICES/ADD_NEW_REGISTER_DATA',
    ADD_REGISTER_ITEM = 'LKP/INVOICES/ADD_REGISTER_ITEM',
    DEL_NEW_REGISTER_DATA = 'LKP/INVOICES/DEL_NEW_REGISTER_DATA',
    SELECTED_ROW_KEY_REGISTERS = 'LKP/INVOICES/SELECTED_ROW_KEY_REGISTERS',
    SELECTED_ROW_KEY_REGISTER_ITEMS = 'LKP/INVOICES/SELECTED_ROW_KEY_REGISTER_ITEMS',
    SELECTED_ROW_KEY_INVOICES = 'LKP/INVOICES/SELECTED_ROW_KEY_INVOICES',
    SELECTED_ROW_KEY_INVOICES_REGISTER_DATA = 'LKP/INVOICES/SELECTED_ROW_KEY_INVOICES_REGISTER_DATA',
    SET_SELECTED_ROW_INVOICE_REGISTER_ITEM = 'LKP/INVOICES/SET_SELECTED_ROW_INVOICE_REGISTER_ITEM',
    ADD_SELECTED_ROW_INVOICE_REGISTER_ITEM = 'LKP/INVOICES/ADD_SELECTED_ROW_INVOICE_REGISTER_ITEM',
    DEL_SELECTED_ROW_INVOICE_REGISTER_ITEM = 'LKP/INVOICES/DEL_SELECTED_ROW_INVOICE_REGISTER_ITEM',
    SET_COLLAPSE_REGISTERS = 'LKP/INVOICES/SET_COLLAPSE_REGISTERS',
    SET_INVOICES_FILTERS_VALUE = 'LKP/INVOICES/SET_INVOICES_FILTERS_VALUE',
}

export const invoicesActions = {
    setPeriod: (payload: IPeriodString) =>
        ({
            type: INVOICES_ACTIONS.SET_PERIOD,
            payload,
        }) as const,
    setPaymentPeriod: (payload: IPeriod) =>
        ({
            type: INVOICES_ACTIONS.SET_PAYMENT_PERIOD,
            payload,
        }) as const,
    loadingCommon: (payload: boolean) =>
        ({
            type: INVOICES_ACTIONS.LOADING_COMMON,
            payload,
        }) as const,
    loadingInvoices: (payload: boolean) =>
        ({
            type: INVOICES_ACTIONS.LOADING_INVOICES,
            payload,
        }) as const,
    setInvoices: (payload: IInvoicesResponse[]) =>
        ({
            type: INVOICES_ACTIONS.SET_INVOICES,
            payload,
        }) as const,
    loadingRegisters: (payload: boolean) =>
        ({
            type: INVOICES_ACTIONS.LOADING_REGISTERS,
            payload,
        }) as const,
    loadingRegister: (payload: boolean) =>
        ({
            type: INVOICES_ACTIONS.LOADING_REGISTER,
            payload,
        }) as const,
    reLoadInvoices: (payload: boolean) =>
        ({
            type: INVOICES_ACTIONS.RE_LOADING_INVOICES,
            payload,
        }) as const,
    reLoadRegisters: (payload: boolean) =>
        ({
            type: INVOICES_ACTIONS.RE_LOADING_REGISTERS,
            payload,
        }) as const,
    showInvoiceData: (payload: boolean) =>
        ({
            type: INVOICES_ACTIONS.SHOW_INVOICE_DATA,
            payload,
        }) as const,
    showModalInvoiceData: (payload: boolean) =>
        ({
            type: INVOICES_ACTIONS.SHOW_MODAL_INVOICE_DATA,
            payload,
        }) as const,
    showRegisterData: (payload: boolean) =>
        ({
            type: INVOICES_ACTIONS.SHOW_REGISTER_DATA,
            payload,
        }) as const,
    setErrorsChk: (payload: boolean) =>
        ({
            type: INVOICES_ACTIONS.SET_ERRORS_CHK,
            payload,
        }) as const,
    loadNewRegisterData: (payload: IRegisterItemsData[]) =>
        ({
            type: INVOICES_ACTIONS.LOAD_NEW_REGISTER_DATA,
            payload,
        }) as const,
    addNewRegisterData: (payload: IRegisterItemsData[]) =>
        ({
            type: INVOICES_ACTIONS.ADD_NEW_REGISTER_DATA,
            payload,
        }) as const,
    addRegisterItem: (payload: IRegisterItemsData[]) =>
        ({
            type: INVOICES_ACTIONS.ADD_REGISTER_ITEM,
            payload,
        }) as const,
    delNewRegisterData: (payload: IRegisterItemsData) =>
        ({
            type: INVOICES_ACTIONS.DEL_NEW_REGISTER_DATA,
            payload,
        }) as const,
    createRegister: (payload: boolean) =>
        ({
            type: INVOICES_ACTIONS.CREATE_REGISTER,
            payload,
        }) as const,
    editRegister: (payload: boolean) =>
        ({
            type: INVOICES_ACTIONS.EDIT_REGISTER,
            payload,
        }) as const,
    setSelectedRowKeyRegisters: (payload: string) =>
        ({
            type: INVOICES_ACTIONS.SELECTED_ROW_KEY_REGISTERS,
            payload,
        }) as const,
    setSelectedRowKeyRegisterItems: (payload: string) =>
        ({
            type: INVOICES_ACTIONS.SELECTED_ROW_KEY_REGISTER_ITEMS,
            payload,
        }) as const,
    setSelectedRowKeyInvoices: (payload: string) =>
        ({
            type: INVOICES_ACTIONS.SELECTED_ROW_KEY_INVOICES,
            payload,
        }) as const,
    setSelectedRowKeyInvoicesForRegisterData: (payload: string[]) =>
        ({
            type: INVOICES_ACTIONS.SELECTED_ROW_KEY_INVOICES_REGISTER_DATA,
            payload,
        }) as const,
    setSelectedRowInvoiceRegisterItem: (payload: IRegisterItemsData[]) =>
        ({
            type: INVOICES_ACTIONS.SET_SELECTED_ROW_INVOICE_REGISTER_ITEM,
            payload,
        }) as const,
    addSelectedRowInvoiceRegisterItem: (payload: IRegisterItemsData) =>
        ({
            type: INVOICES_ACTIONS.ADD_SELECTED_ROW_INVOICE_REGISTER_ITEM,
            payload,
        }) as const,
    delSelectedRowInvoiceRegisterItemByIndex: (payload: number) =>
        ({
            type: INVOICES_ACTIONS.DEL_SELECTED_ROW_INVOICE_REGISTER_ITEM,
            payload,
        }) as const,
    setCollapseRegisters: (payload: boolean) =>
        ({
            type: INVOICES_ACTIONS.SET_COLLAPSE_REGISTERS,
            payload,
        }) as const,
    setInvoicesFiltersValue: (payload: null | IInvoicesTableFilters) =>
        ({
            type: INVOICES_ACTIONS.SET_INVOICES_FILTERS_VALUE,
            payload,
        }) as const,
};

export type InvoicesActionsType = InferActionsTypes<typeof invoicesActions>;
