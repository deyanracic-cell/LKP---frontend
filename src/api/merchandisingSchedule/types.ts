import { IScheduleItem, ScheduleFilter, ScheduleSort } from 'types/merchandisingSchedule';
import { IScheduleDetailApi } from 'types/merchandisingScheduleDetail';

import { ICommonResponse } from '../types';

export interface IScheduleQueryParams {
    start?: number;
    size?: number;
    filter?: ScheduleFilter;
    supplierId: string;
    sort?: ScheduleSort;
}

export interface IScheduleResponse extends ICommonResponse {
    data: IScheduleItem[];
    total: number;
}

export interface IScheduleDetailResponse {
    data: IScheduleDetailApi;
}
