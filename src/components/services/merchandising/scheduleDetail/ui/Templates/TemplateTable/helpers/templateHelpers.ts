import dayjs from 'dayjs';
import { DateFormat } from 'types';

import {
    FillingMethodEnum,
    IMerchandisingTemplateWorkSchedule,
} from '../../../../../../../../api/merchandisingScheduleTemlates/types';
import {
    nullDate1c,
    weekDays,
} from '../../../../../../../../const/merchandising/scheduleTemplatesConst';
import { ITemplateColumn } from '../types';

export const createWeekDays = (): ITemplateColumn[] => {
    return weekDays.map((_, index) => {
        return {
            dayNumber: index,
            start: null,
            end: null,
        };
    });
};

export const transformTemplatesColumnsToApi = (
    columns: ITemplateColumn[],
): {
    start: string;
    end: string;
}[] => {
    return columns.map((column) => {
        const { start, end, dayNumber } = column;
        if (!start && !end) {
            return {
                start: nullDate1c,
                end: nullDate1c,
            };
        }

        return {
            start: dayjs()
                .day(dayNumber)
                .set('hour', dayjs(start).hour())
                .set('minutes', dayjs(start).minute())
                .set('seconds', 0)
                .format(DateFormat.toServerString),
            end: dayjs()
                .day(dayNumber)
                .set('hour', dayjs(end).hour())
                .set('minutes', dayjs(end).minute())
                .set('seconds', 0)
                .format(DateFormat.toServerString),
        };
    });
};

export const transformTemplateFromApi = (
    schedule: IMerchandisingTemplateWorkSchedule[],
    fillingMethod: FillingMethodEnum,
): ITemplateColumn[] => {
    const isByWeeks = fillingMethod === FillingMethodEnum.BY_WEEKS;
    const days = isByWeeks ? weekDays : schedule;

    return days.map((_, index) => {
        const { start, end } = schedule[index] || {};
        const isNullDate = !start || dayjs(start).isSame(dayjs(nullDate1c));

        return {
            start: isNullDate ? null : dayjs(start),
            end: isNullDate ? null : dayjs(end),
            // 🟢 тут главное изменение
            dayNumber: isByWeeks ? index : index + 1,
        };
    });
};
