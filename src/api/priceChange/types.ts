import { ICommonResponse } from 'api/types';
import { IValue, IWaresLists } from 'types';

export interface IExcelPriceChangeRequest {
    supplierId: string;
    waresGroup: string;
}

export interface IApplicationsApi {
    id: string;
    name: string;
    number: string;
    date: string;
    status: IValue;
    focus: boolean;
    error: boolean;
    typeChange: string;
}

export interface IApplicationsColumn {
    key: string;
    name: string;
    number: string;
    date: string;
    applicationId: string;
    focus: boolean;
    error?: boolean;
}

export interface IApplications extends IApplicationsColumn {
    children: IApplicationsColumn[];
    sortStatus: number | undefined;
}
export interface IApplicationsResponse {
    tableContent: IApplications[];
    dataApi: IApplicationsApi[];
}
export interface IApplicationsRequest {
    supplierId: string;
    applicationId?: string;
}

export interface IWaresGroupsRequest {
    supplierId: string;
    showDisabled: boolean;
}

export interface IWaresGroupsApi {
    id: string;
    name: string;
    date: string;
    active: boolean;
}

export interface IWaresGroupsResponse {
    key: string;
    id: string;
    name: string;
    date: string;
    active: boolean;
}

export interface IApplicationsDeleteRequest {
    applicationId: string;
    fileId: string;
}
export interface IApplicationsPostRequest {
    applicationId: string;
    name: string;
    extension: string;
    data: string;
    userUuid: string | null;
}
export interface IDirectionsResponse {
    label: string;
    value: string;
}

export interface IPriceWaresApi {
    lastPrice: number;
    lastDate: string;
    newPrice: number;
    yearPrice: number;
    comment: string | null;
}

export interface IApprovalApi {
    position: string;
    comment: string;
    approval: boolean;
}

export interface IRegionPriceWaresApi extends IPriceWaresApi {
    id: string;
    value: string;
    approval?: IApprovalApi[];
}
export interface IWaresListsApi {
    id: string;
    activity: boolean;
    changed?: boolean;
    name: string;
    code: string;
    warning: boolean;
    warningDescription: string;
    producer: string;
    regionsPrice: IRegionPriceWaresApi[];
}

export interface IApplicationApi {
    id: string;
    name: string;
    number: string;
    comment: string;
    dateFrom: string;
    status: IValue;
    direction: IValue;
    waresList: IWaresListsApi[];
    priceList: IValue;
    base: IValue;
    typeChange: string;
}

export interface IApplicationRequest {
    applicationId: string;
    activity: boolean;
    searchedWares: string;
}

export interface IApplicationResponse extends ICommonResponse {
    data: IApplicationApi;
}

export interface IWaresListRequest {
    supplierId: string;
    waresGroup: string | undefined;
    activity: boolean;
    searchedWares: string;
}

export interface IWaresListResponse {
    tableContent: IWaresLists[];
    regions: IValue[];
    changedWaresId: string[];
    changedWaresPrice: { id: string; regId: string; price: number }[];
    approvalPositions: string[];
}

export interface IRegionsPriceApi {
    id: string;
    newPrice: number;
    comment: string;
    lastPrice: number;
    yearPrice: number;
    lastDate: string;
}

export interface IChangeWaresPriceApi {
    id: string;
    regions: IRegionsPriceApi[];
}

export interface IPostApplicationRequest {
    supplierCode: string;
    status: string;
    comment: string;
    direction: string;
    priceGroup: string;
    dateFrom: string;
    changeWares: IChangeWaresPriceApi[];
}

export interface IDataSendToApproveApplicationRequest extends IPostApplicationRequest {
    priceChangeAppId: string;
}

export interface IPutApplicationRequest {
    applicationId: string;
    oldStatus: string;
    body: IPostApplicationRequest;
}

export interface IReApproveApplicationRequest {
    priceChangeAppId: string;
    userUuid: string | null;
    supplierId: string;
}
export interface ICancelFormationApplicationRequest extends IReApproveApplicationRequest {}

export interface ISendToApproveApplicationRequest extends IReApproveApplicationRequest {
    data: IDataSendToApproveApplicationRequest[];
    oldStatus: string;
}
export interface IWaresPriceHistoryRequest {
    supplierId: string;
    wares: string;
    waresGroup: string;
}

export interface IHistoryWaresResponse {
    id: string;
    period: string;
    waresgroupName: string;
    wares: string;
    region: string;
    percent: number;
    price: number;
}

export interface IExcelUploadRequest {
    supplierId: string;
    waresGroup: string;
    applicationId: string;
    data: string;
}

export interface IWaresRulesResponse extends ICommonResponse {
    data: {
        inflation: number;
        day: number;
    };
}
