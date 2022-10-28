import { IInvoicesResponse, IRegisterItemsData } from 'api/invoice/types'
import { InferActionsTypes } from 'redux/store'
import {
    IPeriod,
    // IRegisterHeader,
    // IInvoicesFilters,
    // IRegisterItemsData,
    // IRegisterResponse,
    IInvoicesTableFilters,
} from 'types'

export enum INVOICES_ACTIONS {
    // CHANGE_PERIOD = 'LKP/SCHEDULE_DELIVERY/CHANGE_PERIOD',
    SET_PERIOD = 'LKP/INVOICES/SET_PERIOD',
    SET_PAYMENT_PERIOD = 'LKP/INVOICES/SET_PAYMENT_PERIOD',
    LOADING_COMMON = 'LKP/INVOICES/LOADING_COMMON',
    LOADING_INVOICES = 'LKP/INVOICES/LOADING_INVOICES',
    // LOADING_INVOICE = 'LKP/INVOICES/LOADING_INVOICE',
    SET_INVOICES = 'LKP/INVOICES/SET_INVOICES',
    // GET_INVOICE_DATA = 'LKP/INVOICES/SET_INVOICE_DATA',
    // LOAD_INVOICE_DATA = 'LKP/INVOICES/LOAD_INVOICE_DATA',
    // SET_REGISTERS = 'LKP/INVOICES/SET_REGISTERS',
    // ADD_REGISTERS = 'LKP/INVOICES/ADD_REGISTERS',
    // GET_REGISTER_DATA = 'LKP/INVOICES/GET_REGISTER_DATA',
    // LOAD_REGISTER_DATA = 'LKP/INVOICES/LOAD_REGISTER_DATA',
    LOADING_REGISTERS = 'LKP/INVOICES/LOADING_REGISTERS',
    LOADING_REGISTER = 'LKP/INVOICES/LOADING_REGISTER',
    RE_LOADING_INVOICES = 'LKP/INVOICES/RE_LOADING_INVOICES',
    RE_LOADING_REGISTERS = 'LKP/INVOICES/RE_LOADING_REGISTERS',
    SHOW_INVOICE_DATA = 'LKP/INVOICES/SHOW_INVOICE_DATA',
    SHOW_MODAL_INVOICE_DATA = 'LKP/INVOICES/SHOW_MODAL_INVOICE_DATA',
    SHOW_REGISTER_DATA = 'LKP/INVOICES/SHOW_REGISTER_DATA',
    SET_ERRORS_CHK = 'LKP/INVOICES/SET_ERRORS_CHK',
    // SET_INVOICES_FILTERS = 'LKP/INVOICES/SET_INVOICES_FILTERS',
    // SET_INVOICES_FILTERS_LOADING = 'LKP/INVOICES/SET_INVOICES_FILTERS_LOADING',
    CREATE_REGISTER = 'LKP/INVOICES/CREATE_REGISTER',
    EDIT_REGISTER = 'LKP/INVOICES/EDIT_REGISTER',
    LOAD_NEW_REGISTER_DATA = 'LKP/INVOICES/LOAD_NEW_REGISTER_DATA',
    ADD_NEW_REGISTER_DATA = 'LKP/INVOICES/ADD_NEW_REGISTER_DATA',
    ADD_REGISTER_ITEM = 'LKP/INVOICES/ADD_REGISTER_ITEM',
    DEL_NEW_REGISTER_DATA = 'LKP/INVOICES/DEL_NEW_REGISTER_DATA',
    // AFTER_SEND_NEW_REGISTER = 'LKP/INVOICES/AFTER_SEND_NEW_REGISTER',
    SELECTED_ROW_KEY_REGISTERS = 'LKP/INVOICES/SELECTED_ROW_KEY_REGISTERS',
    // AFTER_SEND_CHG_REGISTER = 'LKP/INVOICES/AFTER_SEND_CHG_REGISTER',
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
    setPeriod: (payload: IPeriod) =>
        ({
            type: INVOICES_ACTIONS.SET_PERIOD,
            payload,
        } as const),
    setPaymentPeriod: (payload: IPeriod) =>
        ({
            type: INVOICES_ACTIONS.SET_PAYMENT_PERIOD,
            payload,
        } as const),
    loadingCommon: (payload: boolean) =>
        ({
            type: INVOICES_ACTIONS.LOADING_COMMON,
            payload,
        } as const),
    loadingInvoices: (payload: boolean) =>
        ({
            type: INVOICES_ACTIONS.LOADING_INVOICES,
            payload,
        } as const),
    // loadingInvoice: (payload: boolean) =>
    //     ({
    //         type: INVOICES_ACTIONS.LOADING_INVOICE,
    //         payload,
    //     } as const),
    setInvoices: (payload: IInvoicesResponse[]) =>
        ({
            type: INVOICES_ACTIONS.SET_INVOICES,
            payload,
        } as const),
    // getInvoiceData: (payload: any) =>
    //     ({
    //         type: INVOICES_ACTIONS.GET_INVOICE_DATA,
    //         payload,
    //     } as const),
    // loadInvoiceData: (payload: IInvoicesResponse | null) =>
    //     ({
    //         type: INVOICES_ACTIONS.LOAD_INVOICE_DATA,
    //         payload,
    //     } as const),
    // setRegisters: (payload: IRegisterHeader[]) =>
    //     ({
    //         type: INVOICES_ACTIONS.SET_REGISTERS,
    //         payload,
    //     } as const),
    // addRegisters: (payload: IRegisterHeader) =>
    //     ({
    //         type: INVOICES_ACTIONS.ADD_REGISTERS,
    //         payload,
    //     } as const),
    // getRegisterData: (payload: any) =>
    //     ({
    //         type: INVOICES_ACTIONS.GET_REGISTER_DATA,
    //         payload,
    //     } as const),
    // loadRegisterData: (payload: IRegisterData | null) =>
    //     ({
    //         type: INVOICES_ACTIONS.LOAD_REGISTER_DATA,
    //         payload,
    //     } as const),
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
    showModalInvoiceData: (payload: boolean) =>
        ({
            type: INVOICES_ACTIONS.SHOW_MODAL_INVOICE_DATA,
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
    // setInvoicesFiltersLoading: (payload: boolean) =>
    //     ({
    //         type: INVOICES_ACTIONS.SET_INVOICES_FILTERS_LOADING,
    //         payload,
    //     } as const),
    // setInvoicesFilters: (payload: IInvoicesFilters) =>
    //     ({
    //         type: INVOICES_ACTIONS.SET_INVOICES_FILTERS,
    //         payload,
    //     } as const),
    loadNewRegisterData: (payload: IRegisterItemsData[]) =>
        ({
            type: INVOICES_ACTIONS.LOAD_NEW_REGISTER_DATA,
            payload,
        } as const),
    addNewRegisterData: (payload: IRegisterItemsData[]) =>
        ({
            type: INVOICES_ACTIONS.ADD_NEW_REGISTER_DATA,
            payload,
        } as const),
    addRegisterItem: (payload: IRegisterItemsData[]) =>
        ({
            type: INVOICES_ACTIONS.ADD_REGISTER_ITEM,
            payload,
        } as const),
    delNewRegisterData: (payload: IRegisterItemsData) =>
        ({
            type: INVOICES_ACTIONS.DEL_NEW_REGISTER_DATA,
            payload,
        } as const),
    createRegister: (payload: boolean) =>
        ({
            type: INVOICES_ACTIONS.CREATE_REGISTER,
            payload,
        } as const),
    editRegister: (payload: boolean) =>
        ({
            type: INVOICES_ACTIONS.EDIT_REGISTER,
            payload,
        } as const),
    // afterSendNewRegister: (payload: {
    //     id: string
    //     needPrintAfterSave: boolean
    // }) =>
    //     ({
    //         type: INVOICES_ACTIONS.AFTER_SEND_NEW_REGISTER,
    //         payload,
    //     } as const),
    setSelectedRowKeyRegisters: (payload: string) =>
        ({
            type: INVOICES_ACTIONS.SELECTED_ROW_KEY_REGISTERS,
            payload,
        } as const),
    // afterSendChgRegister: (payload: string) =>
    //     ({
    //         type: INVOICES_ACTIONS.AFTER_SEND_CHG_REGISTER,
    //         payload,
    //     } as const),
    setSelectedRowKeyRegisterItems: (payload: string) =>
        ({
            type: INVOICES_ACTIONS.SELECTED_ROW_KEY_REGISTER_ITEMS,
            payload,
        } as const),
    setSelectedRowKeyInvoices: (payload: string) =>
        ({
            type: INVOICES_ACTIONS.SELECTED_ROW_KEY_INVOICES,
            payload,
        } as const),
    setSelectedRowKeyInvoicesForRegisterData: (payload: string[]) =>
        ({
            type: INVOICES_ACTIONS.SELECTED_ROW_KEY_INVOICES_REGISTER_DATA,
            payload,
        } as const),
    setSelectedRowInvoiceRegisterItem: (payload: IRegisterItemsData[]) =>
        ({
            type: INVOICES_ACTIONS.SET_SELECTED_ROW_INVOICE_REGISTER_ITEM,
            payload,
        } as const),
    addSelectedRowInvoiceRegisterItem: (payload: IRegisterItemsData) =>
        ({
            type: INVOICES_ACTIONS.ADD_SELECTED_ROW_INVOICE_REGISTER_ITEM,
            payload,
        } as const),
    delSelectedRowInvoiceRegisterItemByIndex: (payload: number) =>
        ({
            type: INVOICES_ACTIONS.DEL_SELECTED_ROW_INVOICE_REGISTER_ITEM,
            payload,
        } as const),
    setCollapseRegisters: (payload: boolean) =>
        ({
            type: INVOICES_ACTIONS.SET_COLLAPSE_REGISTERS,
            payload,
        } as const),
    setInvoicesFiltersValue: (payload: null | IInvoicesTableFilters) =>
        ({
            type: INVOICES_ACTIONS.SET_INVOICES_FILTERS_VALUE,
            payload,
        } as const),
}

export type InvoicesActionsType = InferActionsTypes<typeof invoicesActions>
