/* eslint-disable */

import React, { Dispatch, SetStateAction } from 'react';
import { FormInstance } from 'antd';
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

export type StatusType = {
    id: string;
    value: string;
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
    setActionVisible: (visible: boolean) => void;
    rowProps: IUndersupplyTableItem;
    handleUserAction: (batchParameter: string, reason: string, comment: string) => void;
    actionType: string;
    batchParametersRequest: BatchParametersRequest;
};

export type UserActionFormPropsType = {
    actionVisible: boolean;
    actionType: string;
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

export type PageHeaderTableSupplierContainerPropsType = {
    setParametersVisible: (visible: boolean) => void;
    refreshTableContent: () => void;
    currentSupplier: ISupplier;
    status: StatusType;
    period: PeriodTypeUndersupply;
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

export type PenaltyRegistryFormPropsType = {
    onConfirmHandler: (
        e: React.MouseEvent<HTMLElement> | undefined,
        record: PenaltyRegistryResponse,
    ) => void;
    tableContent: PenaltyRegistryResponse[];
    form: FormInstance<any>;
    isEditing: (record: PenaltyRegistryResponse) => void;
    supplierSolutionOnChangeHandler: (value: string, record: PenaltyRegistryResponse) => void;
    supplierSolutionOnClear: (record: PenaltyRegistryResponse) => void;
    penaltyRegistryVisible: boolean;
    onCloseHandler: () => void;
    period: PeriodTypeUndersupply;
    loading: boolean;
    pageSize: number;
    setPageSize: (pageSize: number) => void;
    downloadFileClick: (segment: string, date: string) => void;
    managerSolutionsFilter: string[];
    paymentOptions: IValue[] | undefined;
    paymentOptionsLoading: boolean;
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

export type UndersupplyInfoFormPropsType = {
    data: UndersupplyReportResponse[];
    gridRef: any;
    onFirstDataRendered: () => void;
    loading: boolean;
};

export interface IUndersupplyTableFilters {
    store: string[] | null;
    producer: string[] | null;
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
    datePickerOnChangeHandler: (date: any, dateString: string[]) => void;
    stateCommon: ICommon;
    formatsParamsValue: any;
    setFormatsParamsValue: (value: any) => void;
    citiesParamsValue: any;
    setCitiesParamsValue: (value: any) => void;
}
