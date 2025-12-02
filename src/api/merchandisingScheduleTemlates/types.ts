import { ICommonResponse } from '../types';

/**
 * Возможные режимы создания графика - по дням недели/по циклам произвольнойй длины
 */
// eslint-disable-next-line no-shadow
export enum FillingMethodEnum {
    BY_WEEKS = 'ПоНеделям',
    BY_CUSTOM_CYCLES = 'ПоЦикламПроизвольнойДлины',
    NONE = '',
}

export interface IMerchandisingScheduleTemplate {
    guid: string;
    code: string;
    name: string;
    fillingMethod: FillingMethodEnum;
}

export interface IMerchandisingScheduleTemplateResponse extends ICommonResponse {
    data: IMerchandisingScheduleTemplate[];
}

export interface IMerchandisingTemplateWorkSchedule {
    start: string;
    end: string;
}

export interface IMerchandisingScheduleTemplateDetail {
    guid?: string;
    supplierId: string;
    name: string;
    fillingMethod: FillingMethodEnum;
    workSchedule: IMerchandisingTemplateWorkSchedule[];
    code?: string;
}

export interface IMerchandisingScheduleTemplateCreateResponse extends ICommonResponse {
    data: IMerchandisingScheduleTemplateDetail;
}

export interface IMerchandisingScheduleDetailResponse extends ICommonResponse {
    data: IMerchandisingScheduleTemplateDetail;
}
