/* eslint-disable */

import { ICommonResponse } from 'api/types';
import { Dayjs } from 'dayjs';
import { IValue } from 'types';

export interface IOutsourcingInfoResponse extends ICommonResponse {
    data: {
        creating: number;
        toBeAgreed: number;
    };
}
export interface IOutsourcingWorkTypesResponse extends ICommonResponse {
    data: [
        {
            id: string;
            guid: string;
            value: string;
        },
    ];
}
export interface IOutsourcingApplicationsTableRow {
    key: string;
    shop: string;
    shopId: string;
    direction: string;
    directionId: string;
    typeWork: string;
    typeWorkId: string;
    guidStringTask: string;
    gender: string;
    comment: string;
    timeStart: string;
    timeEnd: string;
    //Для конструкции Дата: outsourcingApplication IOutsourcingApplications
    [key: string]: IOutsourcingApplications | any;
    outsourcingApplication: IOutsourcingApplications[];
}

export interface IOutsourcingApplicationsTableAddTableRow extends IOutsourcingApplicationsTableRow {
    employee: string;
    employeeGuid: string;
}

export interface IOutsourcingApplicationsApiResponse extends ICommonResponse {
    data?: IOutsourcingApplicationsTableContentApi[];
}

export interface IOutsourcingApplicationsResponse extends ICommonResponse {
    data: {
        tableContent: IOutsourcingApplicationsTableRow[];
        typeWork: string[];
        direction: string[];
        shop: string[];
    };
}

interface IPagesInfo {
    minPageRow: number;
    maxPageRow: number;
    rowsInPage: number;
    rowsTotal: number;
    pagesTotal: number;
}

interface IOutsourcingApplication {
    date: string;
    timeWork: number;
    timeBreak: number;
    note: string;
    comment: string;
    countFact: number;
    countPlan: number;
    guidTask: string;
    guidStringTask: string;
    guidParent: string;
    parent: boolean;
    changePlan: number;
    employee: string;
    guidEmployee: string;
}

export interface IRow {
    row: number;
    shop: IValue;
    direction: IValue;
    typeWork: IValue;
    gender: string;
    timeStart: string;
    timeEnd: string;
    outsourcingApplication: IOutsourcingApplication[];
}
// TODO сделать нормально
export interface IApplicationsData {
    pagesInfo: IPagesInfo;
    stores: IValue[];
    directions: IValue[];
    typeWorks: IValue[];
    rows: IRow[];
}

interface IDataApplication {
    id: null;
    applications: [];
    pagesInfo: IPagesInfo;
}

export interface IOutsourcingApplicationsResponse2 extends ICommonResponse {
    data: IDataApplication;
}

export interface IOutsourcingApplicationSendCompletedRequest
    extends IOutsourcingApplicationsRequest {
    email: string | null;
}

export interface IOutsourcingApplicationSendCompletedResponse extends ICommonResponse {
    date: {
        id: null;
        status: boolean;
    };
}

export interface IOutsourcingApplicationsRequest {
    supplierCode: string;
    dateFrom: string;
    dateTo: string;
    stores: string;
}

export interface IPaginationForOutsourcingApplications {
    pageNumber: number;
    pageSize: number;
}

export interface IOrderForOutsourcingApplications {
    id: string;
    asc: boolean;
}

export interface IFilterForOutsourcingApplications {
    id: string;
    value: string;
}

export interface IOutsourcingApplicationsRequest2 {
    supplierId: string;
    dateFrom: string;
    dateTo: string;
    pagination: IPaginationForOutsourcingApplications;
    filter: IFilterForOutsourcingApplications[];
    order: IOrderForOutsourcingApplications[];
}

export interface IOutsourcingApplicationAddRowEmployeesRequest {
    employee: string;
    dateFrom: string;
    dateTo: string;
    guidStringTask: string;
    deleted: boolean;
}

export interface IOutsourcingApplicationAddRowRequest extends IOutsourcingApplicationsRequest {
    typeWork: string;
    direction: string;
    store: string;
    guidStringTask: string;
    employees: IOutsourcingApplicationAddRowEmployeesRequest[];
}

export interface IOutsourcingApplicationAddDayRequest extends IOutsourcingApplicationsRequest {
    typeWork: string;
    direction: string;
    store: string;
    date: string;
    guidStringTask: string;
    guidTask: string;
    employees: IOutsourcingAddDayEmployeeTableRow[];
}

export interface IOutsourcingApplications {
    date: string;
    timeStart: string;
    timeEnd: string;
    comment: string;
    countFact: number;
    countPlan: number;
    guidTask: string;
    guidStringTask: string;
    guidEmployee: string;
    employee: string;
    gender: string;
    changePlan: boolean;
    employeeGuid: string;
}
export interface IOutsourcingApplicationsByDate extends IOutsourcingApplications {
    directionId: string;
    typeWorkId: string;
    shop: string;
    shopId: string;
    key: string;
    direction: string;
    typeWork: string;
}

export interface IOutsourcingApplicationsTableContentApi {
    shop: IValue;
    direction: IValue;
    typeWork: IValue;
    guidStringTask: string;
    gender: string;
    comment: string;
    outsourcingApplication: IOutsourcingApplications[];
}

export interface IOutsourcingAddDayInfo {
    shopId: string;
    directionId: string;
    typeWorkId: string;
    timeStart: string;
    timeEnd: string;
    gender: string;
    guidTask: string;
    date: string;
    guidStringTask: string;
    direction: string;
    typeWork: string;
    shop: string;
}

export interface IOutsourcingEmployeesTableRow {
    employee: string;
    inn: string;
    employeeGuid: string;
    firstname: string;
    surname: string;
    patronymic: string;
    passportSeries: string;
    passportNumber: string;
    passport: string;
    address: string;
    fileData: string;
    birthdate: string;
    phone: string;
    city: string;
    cityGuid: string;
    date: string;
    status: string;
    statusName: string;
    reasonForRevision: string;
    guidUnreliable: string;
    oldSurname: string;
    passportIssueDate: string;
    checkID: string;
}

export interface IOutsourcingEmployeesResponse extends ICommonResponse {
    data: { tableContent: IOutsourcingEmployeesTableRow[]; city: string[] };
}

export interface IOutsourcingEmployeesApiResponse extends ICommonResponse {
    data: IOutsourcingEmployeesTableRow[];
}

export interface IOutsourcingEmployeesRequest {
    supplierCode: string;
    stores: string;
    returnFiles?: boolean;
    employeeGuid?: string;
}

export interface IOutsourcingEmployeeAddRequest extends IOutsourcingEmployeesRequest {
    inn: string;
    name: string;
    firstname: string;
    surname: string;
    patronymic: string;
    passportSeries: string;
    passportNumber: string;
    address: string;
    phone: string;
    fileData: string;
    birthdate: string;
    date: string;
    cityGuid: string;
    guidUnreliable: string;
    oldSurname: string;
    passportIssueDate: string;
    employeeGuid?: string;
}

export interface IOutsourcingEmployeeUpdateRequest extends IOutsourcingEmployeeAddRequest {
    employeeGuid: string;
    checkID: string;
    editMoreColumns: boolean;
}

export interface IExcelUploadOutsourcingEmployeesRequest extends IOutsourcingEmployeesRequest {
    data: string;
}

export interface IOutsourcingEmployeeDeleteRequest extends IOutsourcingEmployeesRequest {
    employeeGuid: string;
}

export interface IOutsourcingPretensionsRequest {
    supplierCode: string;
    dateFrom: string;
    dateTo: string;
    stores: string;
}

export interface IOutsourcingPretensionsTableRow {
    shop: string;
    date: string;
    guid: string;
    name: string;
    number: string;
    status: string;
    responsible: string;
}

export interface IOutsourcingPretensionsTableApi extends ICommonResponse {
    data: IOutsourcingPretensionsTableApiData[];
}

export interface IOutsourcingPretensionsTableApiData {
    shop: IValue;
    date: string;
    guid: string;
    name: string;
    number: string;
    status: string;
    responsible: string;
}

export interface IOutsourcingPretensionsResponse extends ICommonResponse {
    data: {
        tableContent: IOutsourcingPretensionsTableRow[];
        shop: string[];
        status: string[];
        responsible: string[];
    };
}

export interface IOutsourcingPretensionAddEmployeeBody {
    employee: string;
    direction: string;
    typeWork: string;
    date: string;
    hours: number;
}

export interface IOutsourcingPretensionAddBody {
    dateFrom: string;
    dateTo: string;
    store: string;
    comment: string;
    employees: IOutsourcingPretensionAddEmployeeBody[];
    needSendToApprove: boolean;
    pretensionId: string;
}

export interface IOutsourcingPretensionAddRequest extends IOutsourcingPretensionsRequest {
    data: IOutsourcingPretensionAddBody;
}

export interface IOutsourcingPretensionEmployeeTableRow {
    id: string;
    employee: string;
    employeeGuid: string;
    direction: string;
    directionGuid: string;
    typeWork: string;
    typeWorkGuid: string;
    date: string;
    countFact: number;
    countPretension: number;
}

export interface IOutsourcingSelectionEmployeesRequest {
    supplierCode: string;
    dateFrom: string;
    dateTo: string;
    store: string;
}

export interface IOutsourcingSelectionEmployeesResponse extends ICommonResponse {
    data: {
        tableContent: IOutsourcingPretensionEmployeeTableRow[];
        employee: string[];
        direction: string[];
        typeWork: string[];
    };
}

export interface IOutsourcingSelectionEmployeesApiData {
    employee: IValue;
    direction: IValue;
    typeWork: IValue;
    date: string;
    countFact: number;
    countPretension: number;
}

export interface IOutsourcingSelectionEmployeesApi extends ICommonResponse {
    data: IOutsourcingSelectionEmployeesApiData[];
}

export interface IAttachmentDeleteRequest {
    applicationId: string;
    fileId: string;
}
export interface IAttachmentPostRequest {
    applicationId: string;
    name: string;
    extension: string;
    data: string;
    userUuid: string | null;
}

export interface IOutsourcingPretensionInfoApi extends ICommonResponse {
    data: IOutsourcingPretensionInfoApiData;
}

export interface IOutsourcingPretensionInfoApiData extends IOutsourcingPretensionsTableApiData {
    employees: IOutsourcingSelectionEmployeesApiData[];
    dateFrom: string;
    dateTo: string;
    comment: string;
    canEdit: boolean;
    canSendToApprove: boolean;
}

export interface IOutsourcingPretensionInfoResponse extends ICommonResponse {
    data?: IOutsourcingPretensionInfoDataResponse;
}

export interface IOutsourcingPretensionInfoDataResponse extends IOutsourcingPretensionsTableRow {
    employees: IOutsourcingSelectionEmployeesResponse;
    dateFrom: Dayjs;
    dateTo: Dayjs;
    comment: string;
    canEdit: boolean;
    canSendToApprove: boolean;
}

export interface IOutsourcingAddDayEmployeeTableRow {
    key: number;
    employeeGuid?: string;
    timeStart: string;
    timeEnd: string;
    timeWork: number;
    timeBreak: number;
    guidStringTask: string;
    comment?: string;
    note?: string;
}

export interface IOutsourcingApplicationDayEmployeesApi extends ICommonResponse {
    data: {
        employee: IValue;
        timeStart: string;
        timeEnd: string;
        timeWork: number;
        timeBreak: number;
        guidStringTask: string;
        comment?: string;
    }[];
}

export interface IOutsourcingApplicationDayEmployeesRequest {
    supplierCode: string;
    store: string;
    direction: string;
    typeWork: string;
    timeStart: string;
    timeEnd: string;
    gender: string;
    guidTask: string;
}

export interface IOutsourcingApplicationDayEmployeesResponse extends ICommonResponse {
    data: IOutsourcingAddDayEmployeeTableRow[];
}

interface IOutsourcingStore {
    store: string;
}

interface IOutsourcingTypeWorks {
    typeWork: string;
}

interface IOutsourcingEmployees {
    employee: string;
}

interface IOutsourcingCity {
    city: string;
}

interface IOutsourcingDirection {
    direction: string;
}

export interface IOutsourcingSheetCompletedRequest {
    supplierCode: string;
    separate: number;
    dateFrom: string;
    dateTo: string;
    stores: IOutsourcingStore[];
    typeWorks: IOutsourcingTypeWorks[];
    employees: IOutsourcingEmployees[];
}

export interface IOutsourcingSheetWorkRaitingRequest {
    supplierCode: string;
    dateFrom: string;
    dateTo: string;
    stores: IOutsourcingStore[];
    typeWorks: IOutsourcingTypeWorks[];
    employees: IOutsourcingEmployees[];
}

export interface OutsourcingSheetCompletedReportDay {
    dayNum: number;
    day: number;
    night: number;
    attendance: boolean;
}

export interface OutsourcingSheetWorkRaitingReportDay {
    rating: number;
    date: string;
    shopName: string;
}

export interface IOutsourcingSheetCompletedReportRow {
    division: string;
    direction: string;
    employee: string;
    employeeName: string;
    typeWork: string;
    typeWorkName: string;
    unit: string;
    totalDay: number;
    totalNight: number;
    days: OutsourcingSheetCompletedReportDay[];
}

export interface IOutsourcingSheetWorkRaitingReportRow {
    employeeName: string;
    employeeId: string;
    typeWorkName: string;
    typeWorkId: string;
    days: OutsourcingSheetWorkRaitingReportDay[];
}

export interface IOutsourcingSheetCompletedReport {
    id?: string;
    reportHeader: {
        hourDay: Number;
        hourNight: Number;
    };
    rows: IOutsourcingSheetCompletedReportRow[];
}

export interface IOutsourcingSheetCompletedData {
    dateFrom: Date;
    dateTo: Date;
    reports: IOutsourcingSheetCompletedReport[];
}

export interface IOutsourcingWorkRaitingData {
    dateFrom: Date;
    dateTo: Date;
    rows: IOutsourcingSheetWorkRaitingReportRow[];
    supplier?: string;
    isPrint?: boolean;
}

export interface IOutsourcingSheetCompletedResponse extends ICommonResponse {
    data: IOutsourcingSheetCompletedData;
}

export interface IOutsourcingWorkRaitingResponse extends ICommonResponse {
    data: IOutsourcingWorkRaitingData;
}

export interface IOutsourcingPlanFactRequest {
    supplierCode: string;
    dateFrom: string;
    dateTo: string;
    stores: IOutsourcingStore[];
    typeWorks: IOutsourcingTypeWorks[];
    cities: IOutsourcingCity[];
    directions: IOutsourcingDirection[];
}

export interface OutsourcingPlanFactReportDay {
    date: Date;
    hoursPlan: number;
    hoursFact: number;
    employeePlan: number;
    employeeFact: number;
}

export interface IOutsourcingPlanFactReportRow {
    store: string;
    storeHoursPlan: number;
    storeHoursFact: number;
    storeEmpPlan: number;
    storeEmpFact: number;
    days: OutsourcingPlanFactReportDay[];
}

export interface IOutsourcingPlanFactData {
    reportHeader: {
        dateFrom: Date;
        dateTo: Date;
        hoursTotalPlan: Number;
        hoursTotalFact: Number;
        totalDays: OutsourcingPlanFactReportDay[];
    };
    rows: IOutsourcingPlanFactReportRow[];
}

export interface IOutsourcingPlanFactResponse extends ICommonResponse {
    data: IOutsourcingPlanFactData;
}

export interface ISelectedEmployees {
    employee: string;
    employeeGuid: string;
}
