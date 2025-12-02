import { ICommonResponse } from '../types';

export interface ProductivityReportParams {
    startDate: string; // ISO date
    endDate: string; // ISO date
    merchandiser?: string; // массив guid
    store?: string; // массив guid
    supplierId: string;
}

export interface IProductivityReportItem {
    typeOfOperation: string;
    merchandiser: string;
    merchandiserName: string;
    unit: string;
    month: string;
    date: string;
    quantity: number;
    skuPerHour: number;
    secondsPlan: number;
    secondsFact: number;
    secondsDivergence: number;
}

export interface IProductivityReportApi {
    data: IProductivityReportItem[];
    store: string;
    storeName: string;
}

export interface IProductivityReportResponse extends ICommonResponse {
    data: IProductivityReportApi[];
}
