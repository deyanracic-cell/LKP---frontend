import { IWorkingHourSchedule } from '../../types/merchandisingScheduleDetail';

/** Группировка по dayNumber */
export function groupByDayNumberObject(
    items: IWorkingHourSchedule[],
): Record<number, IWorkingHourSchedule> {
    return items.reduce(
        (acc, it) => {
            acc[it.dayNumber] = it; // дубликаты dayNumber перезапишутся последним
            return acc;
        },
        {} as Record<number, IWorkingHourSchedule>,
    );
}
