import { SchedulesRow } from '../../types/merchandisingScheduleReport';
import { ICommonResponse } from '../types';

export interface SchedulesResponse extends ICommonResponse {
    data: SchedulesRow[];
}

export type SchedulesQuery = {
    startDate: string; // ISO date
    endDate: string; // ISO date
    merchandiser?: string; // массив guid
    store?: string; // массив guid
    supplierId: string;
};
