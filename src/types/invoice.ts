import { FormInstance } from 'antd'
import { IPeriod, IValue } from './common'

export interface IInvoiceItem {
    line: number
    productName: string
    amount: number
    sum: number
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
    paymentSuspended: boolean
    status: string
    paymentOrders: string
    payer: string
    items: IInvoiceItem[]
    orderNumber: string
    orderDate: string
}

export interface IInvoice extends IInvoiceApi {
    key: string
    fullDate: string
}

export interface IRegisterHeaderApi {
    id: string
    number: string
    date: string
    status: string
    completed: number
    numberDocuments: number
    errors: string
    dateStart: string
    editable: boolean
}

export interface IRegisterDataApi extends IRegisterHeaderApi {
    items: IRegisterItemsData[]
}

export interface IRegisterItemsData {
    invoiceId: string
    invoiceNumber: string
    invoiceDate: string
    supplierInvoiceNumber: string
    errors: boolean
}

export interface IRegisterHeader {
    key: string
    id: string
    number: string
    date: string
    status: string
    completed: number
    numberDocuments: number
    errors: string
    dateStart: string
    editable: boolean
    percentReady: string
}

export interface IRegisterData extends IRegisterHeader {
    items: IRegisterItemsData[]
}

export interface IInvoicesProps {
    invoices: IInvoice[]
    loading: boolean
    rowOnClick: (record: IInvoice, rowIndex: number) => void
    rowOnDoubleClick: (record: IInvoice) => void
    rowInfoClick: (record: IInvoice) => void
    selectedRowKey: string
    selectedRowKeyForRegisterData: string[]
    scroll: number
    totalPages: number
    handleChange: (pagination: any, filters: any, sorter: any) => void
    invoicesFilters: IInvoicesFilters
    pageSize: number
    defaultPageSize:number
    setPageSize: (pageSize: number) => void
    filteredValue: null | IInvoicesTableFilters
    sortInfo: null | any
    createRegister: boolean
    editRegister: boolean
    currentPage: number
    confirmSearch: (value: string, field: string) => void
    textSearchFilter: IInvoicesTableTextSearchFilters | false
    checkAllRow: () => void
}

export interface ITransferProps {
    addInvoicesRowsRegister: () => void
    checkAllRow: () => void
}

export interface ITransferContainerProps {
    checkAllRow: () => void
}
export interface IInvoiceProps {
    invoice: IInvoice | null
    loading: boolean
    divId: string
    closeInvoiceData: () => void
    excelInvoice: () => void
    scroll: number
}
export interface IRegistersProps {
    registers: IRegisterHeader[]
    loading: boolean
    rowOnClick: (record: IRegisterHeader, rowIndex: number) => void
    selectedRowKey: string
    createRegister: () => void
    chgCollapse: () => void
    scroll: number | undefined
    refreshTbls: () => void
    statusFilter: string[]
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
export interface IHeaderComponent {
    setParametersVisible: (visible: boolean) => void
    refreshTbls: () => void
    instruction: string | null
    handleClickExcel: () => void
}

export interface IRegisterDataComponent {
    loading: boolean
    createRegister: boolean
    editRegister: boolean
    data: IRegisterItemsData[] | undefined
    rowDelClick: (record: IRegisterItemsData) => void
    cancelRegisterClick: () => void
    sendNewRegisterClick: () => void
    setNeedPrintAfterSave: (needPrintAfterSave: boolean) => void
    printStateRegisterDataClick: () => void
    cancelChgRegisterClick: () => void
    sendChgRegisterClick: () => void
    closeRegisterData: () => void
    showInvoiceInfo: (record: IRegisterItemsData) => void
}

export interface IParamsInvoiceFormProps {
    form: FormInstance<any>
    parametersVisible: boolean
    setParametersVisible: (visible: boolean) => void
    applyParameters: () => void
    setDefaultParameters: () => void
    period: IPeriod
    paymentPeriod: IPeriod
    datePickerOnChangeHandler: (date: any, dateString: string[]) => void
    datePaymentPickerOnChangeHandler: (date: any, dateString: string[]) => void
}
export interface IInvoicesFiltersApi {
    firms: IValue[]
    cities: IValue[]
    stores: IValue[]
    storeFormats: IValue[]
    storages: IValue[]
    errors: IValue[]
    statuses: IValue[]
    paymentDateFrom: string
    paymentDateTo: string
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
    paymentDateFrom: string
    paymentDateTo: string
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
export interface IInvoicesTableTextSearchFilters {
    orderNumber?: string | null
    number?: string | null
    supplierInvoiceNumber?: string | null
    sum? :number | null
    supplierInvoiceSum?: number | null
}

export interface IStateInvoices {
    loadingCommon: boolean
    period: IPeriod
    periodRegisters: IPeriod
    paymentPeriod: IPeriod
    loadingInvoices: boolean
    loadingInvoice: boolean
    invoices: IInvoice[]
    invoiceData: IInvoice | null
    selectedRowInvoicesKey: string
    selectedRowInvoicesKeyForRegisterData: string[]
    selectedRowInvoicesForNewRegisterData: IRegisterItemsData[]
    registers: IRegisterHeader[]
    registerData: IRegisterData | null
    loadingRegisters: boolean
    loadingRegister: boolean
    reLoadInvoices: boolean
    reLoadRegisters: boolean
    showInvoiceData: boolean
    showModalInvoiceData: boolean
    showRegisterData: boolean
    errorsChk: boolean
    invoicesFilters: IInvoicesFilters
    createRegister: boolean
    editRegister: boolean
    newRegisterData: IRegisterItemsData[]
    selectedRowRegistersKey: string
    selectedRowRegisterItemsKey: string
    collapseRegisters: boolean
    invoicesFiltersValue:  null | IInvoicesTableFilters
}

export interface IRegisterItemBodyApi {
    invoiceId: string
}

export interface IRegisterAddBodyApi {
    items: IRegisterItemBodyApi[]
    supplierId: string
}

export interface IRegisterChgBodyApi {
    items: IRegisterItemBodyApi[]
}

export interface IRegisterStatusDataApi {
    id: string
    status: string
}

export interface IInvoicesQueryApi {
    supplierId: string
    dateFrom: string
    dateTo: string
    paymentDateFrom: string
    paymentDateTo: string
    error: boolean
    offset: string
    limit: string
    sort: string
    firms: string
    cities: string
    stores: string
    storeFormats: string
    storages: string
    errors: string
    statuses: string
    supplierInvoiceNumber: string
    orderNumber: string
    number: string
    supplierInvoiceSum: string
    sum :string
}

export interface IInvoicesExcelQueryApi {
    supplierId: string
    dateFrom: string
    dateTo: string
    error: boolean
    firms: string
    cities: string
    stores: string
    storeFormat: string
    storages: string
    errors: string
    statuses: string
    paymentDateFrom: string
    paymentDateTo: string
}

export interface IRegistersQueryApi {
    supplierId: string
    dateFrom: string
    dateTo: string
}

export interface IInvoicesFiltersQueryApi {
    supplierId: string
    dateFrom: string
    dateTo: string
    paymentDateFrom: string
    paymentDateTo: string
    error: boolean
}

export interface ICommonInvoiceProps{
    divId: string
    closeInvoiceData: () => void
    scroll: number

}