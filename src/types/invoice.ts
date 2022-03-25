import { FormInstance } from 'antd'
import { IPeriod, IValue } from './common'
export interface IInvoiceItem {
    line: number
    productName: string
    amount: number
    unit: string
    price: number
}

export interface IInvoicesApi {
    invoices: IInvoiceApi[]
    totalCount: number
}

export interface IInvoiceApi {
    id: string
    number: string
    date: string
    sum: number
    vatAmount: number
    supplierInvoiceNumber: string
    supplierInvoiceDate: string
    supplierInvoiceSum: number
    supplierInvoiceVatAmount: number
    firm: string
    city: string
    store: string
    storeFormat: string
    storage: string
    errors: string
    status: string
    paymentOrders: string
    payer: string
    items: IInvoiceItem[]
}

export interface IInvoice extends  IInvoiceApi{
    key: string
}

export interface IRegisterApi {
    id: string
    number: string
    date: string
    status: string
    completed: number
    numberDocuments: number
    errors: string
    dateStart: string
    items: IRegisterItemsData[]
}

export interface IRegisterItemsData {
    invoiceId: string
    invoiceNumber: string
    invoiceDate: string
    supplierInvoiceNumber: string
    errors: boolean    
}

export interface IRegister {
    key: string
    id: string
    number: string
    date: string
    status: string
    completed: number
    numberDocuments: number
    errors: string
    dateStart: string
    items: IRegisterItemsData[]
    percentReady: string
}

export interface IInvoicesProps {
    invoices: IInvoice[]
    loading: boolean
    rowOnClick: (record: IInvoice, rowIndex: number) => void 
    // rowOnDoubleClick: (record: IInvoice, rowIndex: number) => void 
    selectedRowKey: string
    scroll: number
    totalPages: number
    handleChange: (pagination:any, filters:any, sorter:any) => void 
    invoicesFilters: IInvoicesFilters
    pageSize: number
    setPageSize: (pageSize: number) => void
    filteredValue: null|IInvoicesTableFilters
    sortInfo: null | any
}

export interface IInvoiceProps {
    invoice: IInvoice
    loading: boolean
}
export interface IRegistersProps {
    registers: IRegister[]
    loading: boolean
    rowOnClick: (record: IRegister, rowIndex: number) => void 
    selectedRowKey: string
    createRegister: () => void 
}

export type IRegisterInfoFormProps = {
    registerInfo: {
        sent: string
        accepted: string
        completed: string
        numberDocuments: string
        reportingDate: string
    }
    loading: boolean
    path: string
}


// export interface IHeaderContainer {
//     setParametersVisible: (visible: boolean) => void
//     refreshTbls: () => void
// }

export interface IHeaderComponent {
    setParametersVisible: (visible: boolean) => void
    refreshTbls: () => void
}

// export interface IRegisterData {
//     key: string
//     number: string
//     numberTtn: string
// }

export interface IRegisterDataComponent {
    // register: IRegister | null
    loading: boolean
    createRegister: boolean
    // newRegisterData: IRegisterItemsData[]
    data: IRegisterItemsData[] | undefined
}


export interface IParamsInvoiceFormProps {
    form: FormInstance<any>
    parametersVisible: boolean
    setParametersVisible: (visible: boolean) => void
    applyParameters: () => void
    setDefaultParameters: () => void
    period: IPeriod
    datePickerOnChangeHandler: (date: any, dateString: string[]) => void
    // stateSchedule: IScheduleDelivery                        
    // formatsParamsValue: any
    // setFormatsParamsValue: (value: any) => void
    // citiesParamsValue: any
    // setCitiesParamsValue: (value: any) => void
    // setCheckShopsValue: (value: any) => void
}
export interface IInvoicesFiltersApi {
    firms: IValue[]
    cities: IValue[]
    stores: IValue[]
    storeFormats: IValue[]
    storages: IValue[]
    errors: IValue[]
    statuses: IValue[]
}
export interface IInvoicesFilters {
    loading: boolean
    firms: IValue[]
    cities: IValue[]
    stores: IValue[]
    storeFormats: IValue[]
    storages: IValue[]
    errors: IValue[]
    statuses: IValue[]
}
export interface IInvoicesTableFilters {
    firm: string[] | null
    city: string[] | null
    store: string[] | null
    storeFormat: string[] | null
    storage: string[] | null
    errors: string[] | null
    status: string[] | null
}

export interface IStateInvoices {
    period: IPeriod
    periodRegisters: IPeriod
    loadingInvoices: boolean
    loadingInvoice: boolean
    invoices: IInvoice[]
    invoiceData: IInvoice | null
    registers: IRegister[]
    registerData: IRegister | null
    loadingRegisters: boolean
    loadingRegister: boolean
    reLoadInvoices: boolean
    reLoadRegisters: boolean
    showInvoiceData: boolean
    showRegisterData: boolean
    errorsChk: boolean
    invoicesFilters: IInvoicesFilters
    createRegister: boolean
    newRegisterData: IRegisterItemsData[]
}


