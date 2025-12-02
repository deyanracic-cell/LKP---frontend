import { FillingMethodEnum } from 'api/merchandisingScheduleTemlates/types';
import { Dayjs } from 'dayjs';

export interface IFillModeItem {
    value: FillingMethodEnum;
    label: string;
    helpText?: string;
}

export interface ITemplateColumn {
    dayNumber: number;
    start: Dayjs | null;
    end: Dayjs | null;
}
