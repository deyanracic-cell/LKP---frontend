import {
    IStateInvoices,
    DateType,
    IInvoice,
    IRegisterHeader,
    IInvoicesFilters,
} from 'types'
import moment from 'moment'
import { InvoicesActionsType, INVOICES_ACTIONS } from 'redux/actions/invoices'
import { emptyPeriod } from 'modules/undersupply'

const initialState: IStateInvoices = {
    loadingCommon: false,
    period: {
        startDate: {
            moment: moment().add(-1, 'month'),
            dateString: moment().add(-1, 'month').format('DD-MM-YYYY'),
        } as DateType,
        endDate: {
            moment: moment(),
            dateString: moment().format('DD-MM-YYYY'),
        } as DateType,
    },
    paymentPeriod: emptyPeriod,
    periodRegisters: {
        startDate: {
            moment: moment().add(-3, 'month'),
            dateString: moment().add(-3, 'month').format('DD-MM-YYYY'),
        } as DateType,
        endDate: {
            moment: moment(),
            dateString: moment().format('DD-MM-YYYY'),
        } as DateType,
    },
    invoices: [] as IInvoice[],
    invoicesFiltersValue: null,
    selectedRowInvoicesKey: '',
    selectedRowInvoicesKeyForRegisterData: [],
    selectedRowInvoicesForNewRegisterData: [],
    invoiceData: null,
    loadingInvoices: false,
    loadingInvoice: false,
    registers: [] as IRegisterHeader[],
    registerData: null,
    loadingRegisters: false,
    loadingRegister: false,
    reLoadRegisters: true,
    reLoadInvoices: true,
    showInvoiceData: true,
    showModalInvoiceData: false,
    showRegisterData: false,
    errorsChk: true,
    invoicesFilters: {} as IInvoicesFilters,
    createRegister: false,
    editRegister: false,
    newRegisterData: [],
    selectedRowRegistersKey: '',
    selectedRowRegisterItemsKey: '',
    collapseRegisters: false,
}

export type InitialStateType = typeof initialState

export const invoicesReducer = (
    state = initialState,
    action: InvoicesActionsType
): InitialStateType => {
    switch (action.type) {
        case INVOICES_ACTIONS.SET_PERIOD:
            return {
                ...state,
                period: action.payload,
            }
        case INVOICES_ACTIONS.SET_PAYMENT_PERIOD:
            return {
                ...state,
                paymentPeriod: action.payload,
            }
        case INVOICES_ACTIONS.LOADING_INVOICES:
            return {
                ...state,
                loadingInvoices: action.payload,
            }
        case INVOICES_ACTIONS.LOADING_COMMON:
            return {
                ...state,
                loadingCommon: action.payload,
            }
        case INVOICES_ACTIONS.LOADING_INVOICE:
            return {
                ...state,
                loadingInvoice: action.payload,
            }
        case INVOICES_ACTIONS.SET_INVOICES:
            return {
                ...state,
                invoices: action.payload,
            }
        case INVOICES_ACTIONS.LOAD_INVOICE_DATA:
            return {
                ...state,
                invoiceData: action.payload,
            }
        case INVOICES_ACTIONS.SET_REGISTERS:
            return {
                ...state,
                registers: action.payload,
            }
        case INVOICES_ACTIONS.ADD_REGISTERS:
            return {
                ...state,
                registers: [...state.registers, action.payload],
            }
        case INVOICES_ACTIONS.LOAD_REGISTER_DATA:
            return {
                ...state,
                registerData: action.payload,
            }
        case INVOICES_ACTIONS.LOADING_REGISTERS:
            return {
                ...state,
                loadingRegisters: action.payload,
            }
        case INVOICES_ACTIONS.LOADING_REGISTER:
            return {
                ...state,
                loadingRegister: action.payload,
            }
        case INVOICES_ACTIONS.RE_LOADING_INVOICES:
            return {
                ...state,
                reLoadInvoices: action.payload,
            }
        case INVOICES_ACTIONS.RE_LOADING_REGISTERS:
            return {
                ...state,
                reLoadRegisters: action.payload,
            }
        case INVOICES_ACTIONS.SHOW_INVOICE_DATA:
            return {
                ...state,
                showInvoiceData: action.payload,
            }
        case INVOICES_ACTIONS.SHOW_MODAL_INVOICE_DATA:
            return {
                ...state,
                showModalInvoiceData: action.payload,
            }
        case INVOICES_ACTIONS.SHOW_REGISTER_DATA:
            return {
                ...state,
                showRegisterData: action.payload,
            }
        case INVOICES_ACTIONS.SET_ERRORS_CHK:
            return {
                ...state,
                errorsChk: action.payload,
            }
        case INVOICES_ACTIONS.SET_INVOICES_FILTERS:
            return {
                ...state,
                invoicesFilters: action.payload,
            }
        case INVOICES_ACTIONS.SET_INVOICES_FILTERS_LOADING:
            return {
                ...state,
                invoicesFilters: {
                    ...state.invoicesFilters,
                    loading: action.payload,
                },
            }
        case INVOICES_ACTIONS.LOAD_NEW_REGISTER_DATA:
            return {
                ...state,
                newRegisterData: action.payload,
            }
        case INVOICES_ACTIONS.ADD_REGISTER_ITEM:
            return {
                ...state,
                newRegisterData: [...state.newRegisterData, ...action.payload],
            }
        case INVOICES_ACTIONS.CREATE_REGISTER:
            return {
                ...state,
                createRegister: action.payload,
            }
        case INVOICES_ACTIONS.EDIT_REGISTER:
            return {
                ...state,
                editRegister: action.payload,
            }
        case INVOICES_ACTIONS.SELECTED_ROW_KEY_REGISTERS:
            return {
                ...state,
                selectedRowRegistersKey: action.payload,
            }
        case INVOICES_ACTIONS.SELECTED_ROW_KEY_REGISTER_ITEMS:
            return {
                ...state,
                selectedRowRegisterItemsKey: action.payload,
            }
        case INVOICES_ACTIONS.SELECTED_ROW_KEY_INVOICES:
            return {
                ...state,
                selectedRowInvoicesKey: action.payload,
            }
        case INVOICES_ACTIONS.SELECTED_ROW_KEY_INVOICES_REGISTER_DATA:
            return {
                ...state,
                selectedRowInvoicesKeyForRegisterData: action.payload,
            }
        case INVOICES_ACTIONS.ADD_SELECTED_ROW_INVOICE_REGISTER_ITEM:
            return {
                ...state,
                selectedRowInvoicesForNewRegisterData: [
                    ...state.selectedRowInvoicesForNewRegisterData,
                    action.payload,
                ],
            }
        case INVOICES_ACTIONS.SET_SELECTED_ROW_INVOICE_REGISTER_ITEM:
            return {
                ...state,
                selectedRowInvoicesForNewRegisterData: action.payload,
            }
        case INVOICES_ACTIONS.SET_COLLAPSE_REGISTERS:
            return {
                ...state,
                collapseRegisters: action.payload,
            }
        case INVOICES_ACTIONS.SET_INVOICES_FILTERS_VALUE:
            return {
                ...state,
                invoicesFiltersValue: action.payload,
            }
        default:
            return state
    }
}
