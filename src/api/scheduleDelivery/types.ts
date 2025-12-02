/* eslint-disable */

import { ICommonResponse } from 'api/types';
import { IAvailableStores, IValue } from 'types';

export interface IApplicationsInfoResponse extends ICommonResponse {
    data: {
        creating: number;
        toBeAgreed: number;
        toBeAgreedSupplier: number;
        toBeAgreedManager: number;
        overdue: number;
    };
}

export interface IExcelScheduleRequest {
    supplierCode: string;
    dateFrom: string;
    dateTo: string;
    stores: string;
}

export interface IExcelConditionsRequest {
    supplierCode: string;
    login: string | null;
    stores: string;
}

export interface IScheduleCommonResponse {
    data: any[];
}

export interface IScheduleCommonRequest {
    supplierCode: string;
    dateFrom: string;
    dateTo: string;
    stores: string;
}

export interface IScheduleDeliveryPropsData {
    dateOrder: string;
    timeOrder: string;
    sending: IValue;
    waresGroups: {
        id: number;
        value: string;
    }[];
    producers: {
        id: number;
        value: string;
    }[];
    tempMode: IValue[];
}

export interface IScheduleDeliveryCommApi {
    date: string;
    scheduleData: IScheduleDeliveryPropsData[];
    temporaryScheduleData: IScheduleDeliveryPropsData[];
}

export interface IScheduleDeliveryComm {
    date: string;
    // isTemporarySchedule: boolean
    scheduleData: IScheduleDeliveryPropsData[];
    temporaryScheduleData: IScheduleDeliveryPropsData[];
}

export interface IScheduleTableContentApi extends IValue {
    city: IValue;
    format: IValue;
    scheduleDelivery: IScheduleDeliveryCommApi[];
}

export interface IScheduleDeliveryDays {
    day: string;
    orderDays: number;
}

export interface IScheduleTableConditionsContentApi {
    storeList: IAvailableStores[];
    waresGroups: IValue[];
    producers: IValue[];
    periodicity: { value: number; name: string };
    weekendsOrder: string;
    timeOrder: string;
    sending: IValue;
    tempMode: IValue[];
    dateFrom: string;
    dateTo: string;
    isTemporarySchedule: boolean;
    deliveryDays: IScheduleDeliveryDays[];
    productOrderDays: IScheduleDeliveryDays[];
}

export interface IScheduleTableConditionsContent {
    key: number;
    arrStores: string[];
    arrCities: string[];
    arrFormats: string[];
    arrRegions: string[];
    waresGroups: IValue[];
    valueWaresGroups: string[];
    producers: IValue[];
    valueProducers: string[];
    periodicityString: string;
    periodicity: { value: number; name: string };
    weekendsOrder: string;
    timeOrder: string;
    sending: IValue;
    sendingValue: string;
    tempMode: IValue[];
    arrObjCities: IValue[];
    arrObjFormats: IValue[];
    storeList: IAvailableStores[];
    deliveryDays: IScheduleDeliveryDays[];
    productOrderDays: IScheduleDeliveryDays[];
    dateFromTo: string;
    dateFrom: string;
    dateTo: string;
    isTemporarySchedule: boolean;
    rowClass: string;
}

export interface ITableScheduleConditionsFilters {
    format: string[] | null;
    region: string[] | null;
    city: string[] | null;
    store: string[] | null;
    waresGroup: string[] | null;
    producer: string[] | null;
    sending: string[] | null;
}

export interface IScheduleConditionResponse {
    data: IScheduleTableConditionsContent[];
    filter: ITableScheduleConditionsFilters;
}

export interface IScheduleConditionRequest {
    login: string | null;
    supplierCode: string;
    stores: string;
    temporaryOrRegular: string;
}

export interface IScheduleApplicationDataAddApi {
    storeList: string;
    waresGroups: string;
    producers: string;
    tempMode: string;
    periodicity: number;
    weekendsOrder: string;
    timeOrder: string;
    sending: string;
    comment: string;
    dateFrom: string;
    dateTo: string;
    deliveryDays: IScheduleDeliveryDays[];
    productOrderDays: IScheduleDeliveryDays[];
    deliveryDaysLine: string;
    nearestDelivery: string | null;
}

export interface IApplicationAddRequest {
    oldData: IScheduleApplicationDataAddApi | null;
    newData: IScheduleApplicationDataAddApi;
    supplierCode: string;
    sdApplicationId: string;
    userUuid: string | null;
    isTemporarySchedule: boolean;
    needSend: boolean;
    email?: string;
    phone?: string;
}

export interface IApplicationPreviewRequest extends IApplicationAddRequest {}

export interface ISendApplicationRequest {
    sdApplicationId: string;
    userUuid: string | null;
}

export interface IDataIdResponse extends ICommonResponse {
    data: { id: string };
}

export interface ICancelScheduleRequest {
    dateFrom: string;
    originalDateFrom: string;
    comment: string;
    storeList: string;
    waresGroups: string;
    producers: string;
    tempMode: string;
    supplierCode: string;
    userUuid: string | null;
    isTemporarySchedule: boolean;
}

export interface ISettingsResponse extends ICommonResponse {
    data: { crashByRegion: boolean; crashByCity: boolean };
}

export interface IEditSettingsRequest {
    login: string | null;
    crashByRegion: string;
    crashByCity: string;
}

export interface IApplicationInfoResponse {
    key: number;
    name: string;
    stores: JSX.Element;
    cities: JSX.Element;
    formats: JSX.Element;
    waresGroups: JSX.Element;
    producers: JSX.Element;
    periodicity: JSX.Element;
    weekendsOrder: JSX.Element;
    timeOrder: JSX.Element;
    sending: JSX.Element;
    tempMode: JSX.Element;
    productOrderDays: JSX.Element;
    deliveryDays: JSX.Element;
}

export interface IScheduleApplicationInfoApi {
    oldData: IScheduleTableConditionsContentApi;
    newData: IScheduleTableConditionsContentApi;
    sdApplicationId: string;
    isApplicationAddDelete: boolean;
}

export interface IApplicationEditDataResponse extends ICommonResponse {
    data: IScheduleApplicationInfoApi;
}

export interface ISetApprovalRequest {
    sdApplicationId: string;
    comment: string;
    userUuid: string | null;
    approval: boolean;
}

export interface IApplicationsRequest {
    supplierCode: string;
    userUuid: string | null;
    dateFrom: string;
    dateTo: string;
    stores: string;
    status: string;
    from: string;
}

export interface IScheduleTableStatus {
    value: string;
    class: string;
    editable: boolean;
}

export interface IApplicationsResponse {
    sdApplicationId: string;
    key: string;
    number: number;
    date: string;
    status: IScheduleTableStatus;
    author: string;
    comment: string;
    statusClass: string;
    needApprovalSupplier: boolean;
    commentStatus: string;
    authorIsSupplier: boolean;
    isTemporarySchedule: boolean;
    // orderDays: number
}

export interface IScheduleTableApplicationContentApi {
    id: string;
    number: number;
    date: string;
    status: { id: string; value: string; editable: boolean };
    author: IValue;
    comment: string;
    needApprovalSupplier: boolean;
    commentStatus: string;
    authorIsSupplier: boolean;
    isTemporarySchedule: boolean;
    // orderDays: number
}

export interface IApplicationDeleteRequest {
    sdApplicationId: string;
    userUuid: string | null;
    queryApplications: IApplicationsRequest;
}

export interface IApplicationRequest {
    sdApplicationId: string;
    queryApplications: IApplicationsRequest;
}

export interface IPossibleOptions {
    waresGroupId: string;
    producerId: string;
    tempModeId: string;
}

export interface IPossibleOptionsResponse extends ICommonResponse {
    data: IPossibleOptions[];
}
