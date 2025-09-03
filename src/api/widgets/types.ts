import { ICommonResponse } from 'api/types';

export interface ITurnoverReportGetRequest {
    supplierId: string;
    dateStart: string;
    dateEnd: string;
}

export interface ITurnoverReportData {
    month: string;
    turnover: number;
    year: string;
    id: number | string;
}

export interface ITurnoverReportResponse extends ICommonResponse {
    data: ITurnoverReportData[];
}

export interface IDayPlanFact {
    date: string;
    employeePlan: number;
    employeeFact: number;
    hoursPlan: number;
    hoursFact: number;
    provision?: string;
}

export interface IRowPlanFact {
    store: string;
    storeEmpPlan: number;
    storeEmpFact: number;
    storeHoursPlan: number;
    storeHoursFact: number;
    days: IDayPlanFact[];
}

export interface ITotalDay {
    date: string;
    employeePlan: number;
    employeeFact: number;
    hoursPlan: number;
    hoursFact: number;
}

export interface IReportHeader {
    dateFrom: string;
    dateTo: string;
    hoursTotalPlan: number;
    hoursTotalFact: number;
    totalDays: ITotalDay[];
}

export interface IDataPlanFact {
    reportHeader: IReportHeader;
    rows: IRowPlanFact[];
}

export interface IPlanFactResponse extends ICommonResponse {
    data: IDataPlanFact;
}

export interface IPlanFactPostRequest {
    dateFrom: string;
    dateTo: string;
    stores: { store: string }[];
    typeWorks: { typeWork: string }[];
    cities: { city: string }[];
    directions: { direction: string }[];
    supplierId: string;
}
