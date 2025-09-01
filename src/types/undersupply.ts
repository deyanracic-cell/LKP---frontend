/* eslint-disable */

import React, { Dispatch, SetStateAction } from 'react';
import { FormInstance } from 'antd';
// import { Breakpoint } from "antd/lib/_util/responsiveObserve";
import { ISupplier, IUser, IValue } from 'types';
import { ICommon, IOptions } from './common';
import {
    BatchParametersRequest,
    IUndersupplyTableItem,
    PenaltyRegistryResponse,
    UndersupplyReportResponse,
} from 'api/undersupply/types';
import { Dayjs } from 'dayjs';
import { Breakpoint } from 'antd/lib/_util/responsiveObserver';

export interface IUndersupply {
    status: StatusType;
    period: PeriodTypeUndersupply;
    // tableContent: IUndersupplyTableContent
    // reasons: ReasonsType
    loading: boolean;
}

export type DateTypeUndersupply = {
    dayjs: Dayjs | undefined;
    dateString: string;
};

export type PeriodTypeUndersupply = {
    startDate: DateTypeUndersupply;
    endDate: DateTypeUndersupply;
};

export type PenaltyRegistryFiltersParams = {
    period: PeriodTypeUndersupply;
    segmentsParamsValue: IValue[];
    producersParamsValue: IValue[];
    storeFormatsParamsValue: IValue[];
    managerSolutionsStatusParamsValue: IValue[];
    isPromo: boolean | null;
};

export type UndersupplyTableContentParametersType = {
    supplierCode: string;
    orderStatus: string;
    startDate: string;
    endDate: string;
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

// export type IUndersupplyTableItem = {
//     key: string
//     orderDate: string
//     orderNumber: string
//     store: string
//     ttnNumber: string
//     receiptDatePlan: string
//     receiptDateFact: string
//     name: string
//     code: string
//     producer: string
//     quantity: number
//     sum: number
// }
// export interface IUndersupplyTableContent {
//     totalCount: number
//     orders: IUndersupplyTableItem[]
// }
// export interface IUndersupplyTableItemApi {
//     store: IValue
//     receiptDate: string
//     supplierOrder: IValue
//     nomenclature: IValue
//     producer: IValue
//     quantity: number
//     sum: number
//     reason: string
//     managerСomment: string
//     numberTtn: string
//     documentDate: string
//     barcode: string
// }

// export interface IUndersupplyTableContentApi {
//     totalCount: number
//     orders: IUndersupplyTableItemApi[]
// }

// export type ReasonsType = {
//     id: string
//     value: string
// }[]

export type StatusType = {
    id: string;
    value: string;
};

export type OrderStatusChangeType = {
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

export type TableContentActionType = {
    type: string;
    payload: UndersupplyTableContentParametersType;
};

export type SetStatusActionType = {
    type: string;
    payload: IValue;
};

export type SetPeriodActionType = {
    type: string;
    payload: PeriodTypeUndersupply;
};

export type TableSupplierFormPropsType = {
    tableContent: IUndersupplyTableItem[];
    loading: boolean;
    actionComposition: string[];
    handleActionOnClick: (row: IUndersupplyTableItem, type: string) => void;
    totalPages: number;
    handleChange: (pagination: any, filters: any, sorter: any) => void;
    pageSize: number;
    setPageSize: (pageSize: number) => void;
    sortInfo: null | any;
    scroll: number;
    currentPage: number;
    filteredValue: null | IUndersupplyTableFilters;
    stores: IValue[];
    availableProducers: IOptions[];
};

export type UserActionContainerPropsType = {
    actionVisible: boolean;
    // batchParameters: IValue[]
    setActionVisible: (visible: boolean) => void;
    rowProps: IUndersupplyTableItem;
    handleUserAction: (batchParameter: string, reason: string, comment: string) => void;
    actionType: string;
    batchParametersRequest: BatchParametersRequest;
};

export type UserActionFormPropsType = {
    actionVisible: boolean;
    actionType: string;
    // batchParameters: IValue[]
    // reasons: IValue[]
    reasonId: string;
    setReasonValue: (value: string) => void;
    commentValue: string;
    setCommentValue: (value: string) => void;
    batchParameterValue: string;
    setBatchParameterValue: (value: string) => void;
    clearLocalState: () => void;
    handleButtonClick: (
        event: React.FormEvent<HTMLSelectElement> | React.MouseEvent<HTMLElement, MouseEvent>,
    ) => void;
    batchParametersRequest: BatchParametersRequest;
};

export interface ISelectBatchParametersPropsType {
    batchParameterValue: string;
    batchParametersRequest: BatchParametersRequest;
    setBatchParameterValue: (value: string) => void;
}

export interface ISelectReasonsPropsType {
    reasonId: string;
    setReasonValue: (value: string) => void;
}

export type ParametersTableSupplierContainerPropsType = {
    parametersVisible: boolean;
    setParametersVisible: (visible: boolean) => void;
    status: StatusType;
    period: PeriodTypeUndersupply;
};

// export type ParamsFilterPenalty = {
//     segments: string[]
//     producers: string[]
//     storeFormats: string[]
//     isPromo: boolean
//     managerSolutionStatus: string[]
// }

export type ParametersPenaltyRegistryContainerPropsType = {
    parametersVisible: boolean;
    setParametersVisible: (visible: boolean) => void;
    period: PeriodTypeUndersupply;
    setFiltersParams: (params: any) => void;
    // setPeriod: (period: PeriodTypeUndersupply) => void
    // setSegmentsParamsValue: (value: any) => void
    // setProducersParamsValue: (value: any) => void
    // setStoreFormatsParamsValue: (value: any) => void
    // setManagerSolutionsStatusParamsValue: (value: any) => void
    // setIsPromo: (value: boolean | null) => void
};

export type PageHeaderTableSupplierContainerPropsType = {
    setParametersVisible: (visible: boolean) => void;
    refreshTableContent: () => void;
    currentSupplier: ISupplier;
    status: StatusType;
    period: PeriodTypeUndersupply;
    user: IUser;
    instruction: string | null;
};

export type PageHeaderPenaltyRegistryPropsType = {
    setParametersVisible: (visible: boolean) => void;
    refreshTableContent: () => void;
    user: IUser;
    instruction: string | null;
};

export type PageHeaderTableSupplierFormPropsType = {
    setParametersVisible: (visible: boolean) => void;
    refreshTableContent: () => void;
    handleClickExcel: (e: any) => void;
    beforeUpload: any;
    uploadExcel: any;
    onChangeUpload: (info: any) => void;
    excelMimeTypes: string[];
    excelSubMenuDisabled: boolean;
    user: IUser;
    instruction: string | null;
};

export type PageHeaderReportSupplierFormPropsType = {
    refreshTableContent: () => void;
    datePickerOnChangeHandler: (date: any, dateString: string[]) => void;
    setParametersVisible: (visible: boolean) => void;
    startDate: DateTypeUndersupply;
    endDate: DateTypeUndersupply;
    instruction: string | null;
};

export type ActionsColumnsType = {
    width?: number;
    key: string;
    responsive: Breakpoint[];
    align: string;
    render: (row: IUndersupplyTableItem) => JSX.Element;
};

export type ParametersTableSupplierFormPropsType = {
    form: FormInstance<any>;
    parametersVisible: boolean;
    setParametersVisible: (visible: boolean) => void;
    applyParameters: () => void;
    status: IValue;
    statusList: IValue[];
    setNewStatus: Dispatch<SetStateAction<IValue>>;
    setDefaultParameters: () => void;
    period: PeriodTypeUndersupply;
    datePickerOnChangeHandler: (date: any, dateString: string[]) => void;
};

export type MenuPenaltyRegistryContainerPropsType = {
    period: PeriodTypeUndersupply;
    setPeriod: Dispatch<SetStateAction<PeriodTypeUndersupply>>;
};

export type PenaltyRegistryFormPropsType = {
    onConfirmHandler: (
        e: React.MouseEvent<HTMLElement> | undefined,
        record: PenaltyRegistryResponse,
    ) => void;
    tableContent: PenaltyRegistryResponse[];
    // handleSearch: (
    //     selectedKeys: string[],
    //     confirm: () => void,
    //     dataIndex: string
    // ) => void
    // handleReset: (clearFilters: () => void) => void
    form: FormInstance<any>;
    isEditing: (record: PenaltyRegistryResponse) => void;
    supplierSolutionOnChangeHandler: (value: string, record: PenaltyRegistryResponse) => void;
    supplierSolutionOnClear: (record: PenaltyRegistryResponse) => void;
    penaltyRegistryVisible: boolean;
    onCloseHandler: () => void;
    period: PeriodTypeUndersupply;
    // setPeriod: Dispatch<SetStateAction<PeriodTypeUndersupply>>;
    loading: boolean;
    pageSize: number;
    setPageSize: (pageSize: number) => void;
    downloadFileClick: (segment: string, date: string) => void;
    managerSolutionsFilter: string[];
    paymentOptions: IValue[] | undefined;
    paymentOptionsLoading: boolean;
};

export type ParametersPenaltyRegistryFormPropsType = {
    form: FormInstance<any>;
    parametersVisible: boolean;
    setParametersVisible: (visible: boolean) => void;
    applyParameters: () => void;
    setDefaultParameters: () => void;
    period: PeriodTypeUndersupply;
    datePickerOnChangeHandler: (date: any, dateString: string[]) => void;
    stateCommon: ICommon;
    setSegmentsParamsValue: (value: any) => void;
    setProducersParamsValue: (value: any) => void;
    setStoreFormatsParamsValue: (value: any) => void;
    setManagerSolutionsStatusParamsValue: (value: any) => void;
    setIsPromo: (value: boolean | null) => void;
    listPromo: { key: boolean; value: string }[];
    listManagerSolutionsStatus: { key: string; value: string }[];
};

export interface IEditableCellProps extends React.HTMLAttributes<HTMLElement> {
    editing: boolean;
    dataIndex: string;
    title: any;
    inputType: 'text';
    record: PenaltyRegistryResponse;
    index: number;
    children: React.ReactNode;
}

export type PenaltyInfoFormPropsType = {
    // penaltyInfo: {
    //     reportingDate: string
    //     undersupplyAmount: string
    //     fineAmount: string
    //     pureServiceLevel: string
    // }
    // loading: boolean
    user: IUser;
};

export type PenaltyRegistrySupplierTableContentApiType = {
    supplier: IValue;
    date: string;
    segment: IValue;
    managerSolution: IValue;
    amountToPay: number;
    comment: string;
    supplierSolution: IValue;
    undersupplyQuantity: number;
    undersupplySum: number;
    penaltyAmount: number;
    penaltyPercentage: number;
    pureServiceLevel: number;
    isAvailable: boolean;
    attachments: boolean;
    isPromo: boolean;
    storeFormat: IValue;
    producer: IValue;
};

// export type BatchParametersApiType = {
//     quantityOfGoods: number
//     quantityOfStores: number
//     quantityOfDocuments: number
// }

export type UndersupplyInfoFormPropsType = {
    data: UndersupplyReportResponse[];
    gridRef: any;
    onFirstDataRendered: () => void;
    loading: boolean;
};

export interface IUndersupplyTableFilters {
    store: string[] | null;
    producer: string[] | null;
    // status: string[] | null
    orderNumber: string | null;
    ttnNumber: string | null;
    code: string | null;
    name: string | null;
}

export interface IParamsUndersupplyReportFormProps {
    form: FormInstance<any>;
    parametersVisible: boolean;
    setParametersVisible: (visible: boolean) => void;
    refreshTableContent: () => void;
    setDefaultParameters: () => void;
    // startDate: DateType
    // endDate: DateType
    datePickerOnChangeHandler: (date: any, dateString: string[]) => void;
    stateCommon: ICommon;

    // stateSchedule: IPeriod
    formatsParamsValue: any;
    setFormatsParamsValue: (value: any) => void;
    citiesParamsValue: any;
    setCitiesParamsValue: (value: any) => void;
    // setCheckStoresValue: (value: any) => void
}

// export interface IUndersupplyReportInfoApi {
//     store: string
//     item: string
//     quantityOrdered: number
//     sumOrdered: number
//     quantityBrought: number
//     sumBrought: number
//     quantityUnderdelivery: number
//     sumUnderdelivery: number
//     segment: string
//     category: string
//     family: string
//     itemCode: string
//     vendorCode: string
//     producer: string
//     orderNumber: string
//     orderDate: string
//     receiptDate: string
//     documentDate: string
//     numberTtn: string
//     city: string
//     format: string
//     promoType: string
//     promoStartDate: string
//     promoEndDate: string
//     promoStartDatePurchase: string
//     promoEndDatePurchase: string
//     providerUnderdeliveryQuantity: number
//     providerUnderdeliverySum: number
//     customerUnderdeliveryQuantity: number
//     customerUnderdeliverySum: number
//     reasonUnderdelivery: string
//     serviceLevelQuantity: number
//     serviceLevelSum: number
// }

// export interface UndersupplyReportResponse {
//     store: string
//     item: string
//     quantityOrdered: number
//     sumOrdered: number
//     quantityBrought: number
//     sumBrought: number
//     quantityUnderdelivery: number
//     sumUnderdelivery: number
//     segment: string
//     category: string
//     family: string
//     itemCode: string
//     vendorCode: string
//     producer: string
//     orderNumber: string
//     orderDate: string
//     receiptDate: string
//     documentDate: string
//     numberTtn: string
//     city: string
//     format: string
//     promoType: string
//     promoPeriod: string
//     promoPeriodPurchase: string
//     providerUnderdeliveryQuantity: number
//     providerUnderdeliverySum: number
//     customerUnderdeliveryQuantity: number
//     customerUnderdeliverySum: number
//     reasonUnderdelivery: string
//     serviceLevelQuantity: number
//     serviceLevelSum: number
// }

// export type IPenaltyRegistryAttachmentsDownloadApi = {
//     name: string
//     base64: string
//     extension: string
// }
