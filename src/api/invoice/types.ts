import { ICommonResponse } from 'api/types';
import { IValue } from 'types';

export interface IInvoicesInfoResponse extends ICommonResponse {
    data: {
        sent: string;
        accepted: string;
        completed: string;
        numberDocuments: string;
        reportingDate: string;
    };
}
export interface IExcelInvoicesRequest {
    supplierId: string;
    dateFrom: string;
    dateTo: string;
    error: boolean;
    firms: string;
    cities: string;
    stores: string;
    storeFormat: string;
    storages: string;
    errors: string;
    statuses: string;
    paymentDateFrom: string;
    paymentDateTo: string;
}

export interface IExcelInvoiceRequest {
    invoiceId: string;
    title: string;
}
export interface IInvoicesRequest {
    supplierId: string;
    dateFrom: string;
    dateTo: string;
    paymentDateFrom: string;
    paymentDateTo: string;
    error: boolean;
    offset: number;
    limit: number;
    sort: string;
    firms: string;
    cities: string;
    stores: string;
    storeFormats: string;
    storages: string;
    errors: string;
    statuses: string;
    orderNumber: string;
    supplierInvoiceNumber: string;
    number: string;
    sum: string | number;
    supplierInvoiceSum: string | number;
}
export interface IInvoicesFilters {
    firms: IValue[];
    cities: IValue[];
    stores: IValue[];
    storeFormats: IValue[];
    storages: IValue[];
    errors: IValue[];
    statuses: IValue[];
    paymentDateFrom: string;
    paymentDateTo: string;
}
export interface IInvoicesFiltersResponse extends ICommonResponse {
    data: IInvoicesFilters;
}

export interface IInvoicesFiltersRequest {
    supplierId: string;
    dateFrom: string;
    dateTo: string;
    paymentDateFrom: string;
    paymentDateTo: string;
    error: boolean;
}

export interface IInvoiceItem {
    line: number;
    productName: string;
    amount: number;
    sum: number;
    unit: string;
    price: number;
}
export interface IInvoiceApi {
    id: string;
    number: string;
    date: string;
    sum: number;
    vatAmount: number;
    supplierInvoiceNumber: string;
    supplierInvoiceDate: string;
    supplierInvoiceSum: number;
    supplierInvoiceVatAmount: number;
    firm: string;
    city: string;
    store: string;
    storeFormat: string;
    storage: string;
    errors: string;
    paymentSuspended: boolean;
    status: string;
    paymentOrders: string;
    payer: string;
    items: IInvoiceItem[];
    orderNumber: string;
    orderDate: string;
}
export interface IInvoicesApi {
    invoices: IInvoiceApi[];
    totalCount: number;
}

export interface IInvoicesResponse extends IInvoiceApi {
    key: string;
    fullDate: string;
}

export interface IInvoicesFullResponse {
    totalPages: number;
    tableContent: IInvoicesResponse[];
}

export interface IRegisterHeaderApi {
    id: string;
    number: string;
    date: string;
    status: string;
    completed: number;
    numberDocuments: number;
    errors: string;
    dateStart: string;
    editable: boolean;
}
export interface IRegisterItemsData {
    invoiceId: string;
    invoiceNumber: string;
    invoiceDate: string;
    supplierInvoiceNumber: string;
    errors: boolean;
}

export interface IRegisterDataApi extends IRegisterHeaderApi {
    items: IRegisterItemsData[];
}

export interface IRegistersTable {
    key: string;
    id: string;
    number: string;
    date: string;
    status: string;
    completed: number;
    numberDocuments: number;
    errors: string;
    dateStart: string;
    editable: boolean;
    percentReady: string;
}
export interface IRegisterResponse extends IRegistersTable {
    items: IRegisterItemsData[];
}

export interface IRegisterItemBodyApi {
    invoiceId: string;
}

export interface IRegisterSaveRequest {
    items: IRegisterItemBodyApi[];
    supplierId: string;
}

export interface IRegisterChgBodyApi {
    items: IRegisterItemBodyApi[];
}

export interface IRegisterStatusDataApi {
    id: string;
    status: string;
}

export interface IRegisterSaveResponse extends ICommonResponse {
    data: IRegisterStatusDataApi;
}

export interface IRegistersRequest {
    supplierId: string;
    dateFrom: string;
    dateTo: string;
}

export interface IRegistersResponse {
    tableContent: IRegistersTable[];
    filter: { status: string[] };
}

export interface IRegisterChangeRequest {
    id: string;
    body: IRegisterChgBodyApi;
}

export interface ICheckInvoicesRequest {
    registerId: string;
    body: { invoices: string[] };
    // invoicesId: string;
    newData: IRegisterItemsData[];
}
