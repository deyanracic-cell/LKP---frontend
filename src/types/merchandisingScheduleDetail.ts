import { Dayjs } from 'dayjs';

export interface IWorkingHourSchedule {
    dayNumber: number;
    start: string;
    end: string;
}

export interface IWorkinghourResponsible {
    phone: string;
    name: string;
    email: string;
}

export interface IWorkingHour {
    guid: string;
    merchandiser: string;
    merchandiserName: string;
    store: string;
    storeName: string;
    schedule: IWorkingHourSchedule[];
    responsible: IWorkinghourResponsible;
    storeAddress?: string;
}

export interface IProductGroup {
    productGroup: number;
    name: string;
    // ВАЖНО! тут гуиды от IWorkingHour
    guids: string[];
}

export interface IScheduleDetail {
    guid?: string;
    status: string;
    comment: string;
    workingHours: IWorkingHour[];
    productGroups: IProductGroup[];
    period?: Dayjs | null;
    number?: string;
}

export type IScheduleDetailApi = Omit<IScheduleDetail, 'period'> & {
    period?: string;
};
