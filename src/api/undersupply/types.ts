import { ICommonResponse } from 'api/types';
import { ISupplier, IValue } from 'types';

export interface IUndersupplyTableItemApi {
    store: IValue;
    receiptDate: string;
    supplierOrder: IValue;
    nomenclature: IValue;
    producer: IValue;
    quantity: number;
    sum: number;
    reason: string;
    managerСomment: string;
    numberTtn: string;
    documentDate: string;
    barcode: string;
}

export interface IUndersupplyTableContentApi {
    totalCount: number;
    orders: IUndersupplyTableItemApi[];
}

export type IUndersupplyTableItem = {
    key: string;
    orderDate: string;
    orderNumber: string;
    store: string;
    ttnNumber: string;
    receiptDatePlan: string;
    receiptDateFact: string;
    name: string;
    code: string;
    producer: string;
    quantity: number;
    sum: number;
};
export interface IUndersupplyTableResponse {
    totalCount: number;
    orders: IUndersupplyTableItem[];
}

export type UndersupplyTableRequest = {
    supplierCode: string;
    orderStatus: string;
    dateFrom: string;
    dateTo: string;
    offset?: string | null;
    limit?: string | null;
    sort?: string | null;
    stores?: string | null;
    producers?: string | null;
    // status?: string | null
    orderNumber?: string | null;
    ttnNumber?: string | null;
    code?: string | null;
    name?: string | null;
};

export interface ExcelDownloadResponse extends ICommonResponse {
    data: string;
}

export type ExcelDownloadRequest = {
    orderStatus: string;
    currentSupplier: ISupplier;
    storeCode: string;
    itemCode: string;
    orderNumber: string;
    orderDate: string;
};

export interface ExcelUploadResponse extends ICommonResponse {
    data: string;
}

export type ExcelUploadRequest = {
    isSupplier: boolean;
    data: string;
};

export type BatchParametersApiType = {
    quantityOfGoods: number;
    quantityOfStores: number;
    quantityOfDocuments: number;
};

export interface BatchParametersResponse extends ICommonResponse {
    data: BatchParametersApiType | undefined;
}

export type BatchParametersRequest = {
    orderNumber: string;
    orderDate: string;
    productCode: string;
    orderStatus: string;
    receiptDate: string;
    periodStart: string;
    periodEnd: string;
};

// export interface ChangeOrderStatusResponse extends CommonResponse {
//   data: BatchParametersApiType | undefined;
// }

export type ChangeOrderStatusRequest = {
    feature: string;
    supplierCode: string;
    orderNumber: string;
    orderDate: string;
    storeCode: string;
    productCode: string;
    receiptDate: string;
    currentOrderStatus: string;
    periodStart: string;
    periodEnd: string;
    orderStatus: string;
    reasonCode: string;
    comment: string;
};

export type PenaltyInfoApiType = {
    reportingDate: number;
    undersupplyAmount: number;
    fineAmount: number;
    pureServiceLevel: number;
};

export interface PenaltyInfoResponse extends ICommonResponse {
    data: PenaltyInfoApiType;
}

export type PenaltyInfoRequest = {
    supplierCode: string;
};

export type PenaltyRegistryResponse = {
    key: string;
    date: string;
    segment: string;
    segmentId: string;
    serviceLevel: number;
    quantity: number;
    sum: number;
    penaltyPercentage: number;
    penaltySum: number;
    managerSolution: string;
    amountToPay: number;
    comment: string;
    supplierSolution: string;
    supplierSolutionId: string;
    isAvailable: boolean;
    attachments: boolean;
    isPromo: boolean;
    promoValue: string;
    format: string;
    formatId: string;
    producer: string;
    producerId: string;
};

// export interface PenaltyRegistryResponse extends CommonResponse {
//   data: PenaltyRegistryResponse[];
// }

export type PenaltyRegistryRequest = {
    supplierCode: string;
    periodStart: string;
    periodEnd: string;
    segments: string[];
    producers: string[];
    storeFormats: string[];
    isPromo: boolean | null;
    managerSolutionStatus: string[];
};

export interface PaymentOptionsResponse extends ICommonResponse {
    data: IValue[];
}

export type PenaltyRegistrySaveRequest = {
    supplier: string;
    date: string;
    segment: string;
    supplierSolution: string;
    userUuid: string;
};

export type PenaltyRegistryConfirmRequest = {
    supplierCode: string;
    date: string;
    segmentCode: string;
    userUuid: string;
};

export type AttacmentsPenaltyRegistryDownloadRequest = {
    supplierCode: string;
    date: string;
    segmentCode: string;
};

export type IPenaltyRegistryAttachmentsDownloadApi = {
    name: string;
    base64: string;
    extension: string;
};

export interface AttacmentsPenaltyRegistryDownloadResponse extends ICommonResponse {
    data: IPenaltyRegistryAttachmentsDownloadApi[];
}

export interface ReasonsResponse extends ICommonResponse {
    data: IValue[];
}

export type UndersupplyReportRequest = {
    supplierCode: string;
    dateFrom: string;
    dateTo: string;
    stores: string;
    producers: string;
    segments: string;
};

export interface IUndersupplyReportInfoApi {
    store: string;
    item: string;
    quantityOrdered: number;
    sumOrdered: number;
    quantityBrought: number;
    sumBrought: number;
    quantityUnderdelivery: number;
    sumUnderdelivery: number;
    segment: string;
    category: string;
    family: string;
    itemCode: string;
    vendorCode: string;
    producer: string;
    orderNumber: string;
    orderDate: string;
    receiptDate: string;
    documentDate: string;
    numberTtn: string;
    city: string;
    format: string;
    promoType: string;
    promoStartDate: string;
    promoEndDate: string;
    promoStartDatePurchase: string;
    promoEndDatePurchase: string;
    providerUnderdeliveryQuantity: number;
    providerUnderdeliverySum: number;
    customerUnderdeliveryQuantity: number;
    customerUnderdeliverySum: number;
    // reasonUnderdelivery: string
    serviceLevelQuantity: number;
    serviceLevelSum: number;

    managerSolution: string;
    managerReasonUnderdelivery: string;
    managerComment: string;

    supplierSolution: string;
    supplierReasonUnderdelivery: string;
    supplierComment: string;
}
export type UndersupplyReportResponse = {
    store: string;
    item: string;
    quantityOrdered: number;
    sumOrdered: number;
    quantityBrought: number;
    sumBrought: number;
    quantityUnderdelivery: number;
    sumUnderdelivery: number;
    segment: string;
    category: string;
    family: string;
    itemCode: string;
    vendorCode: string;
    producer: string;
    orderNumber: string;
    orderDate: string;
    receiptDate: string;
    documentDate: string;
    numberTtn: string;
    city: string;
    format: string;
    promoType: string;
    promoPeriod: string;
    promoPeriodPurchase: string;
    providerUnderdeliveryQuantity: number;
    providerUnderdeliverySum: number;
    customerUnderdeliveryQuantity: number;
    customerUnderdeliverySum: number;
    // reasonUnderdelivery: string
    managerSolution: string;
    managerReasonUnderdelivery: string;
    managerComment: string;

    supplierSolution: string;
    supplierReasonUnderdelivery: string;
    supplierComment: string;
};
