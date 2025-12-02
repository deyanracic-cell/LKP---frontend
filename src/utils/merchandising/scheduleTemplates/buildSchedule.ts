import { FillingMethodEnum } from '../../../api/merchandisingScheduleTemlates/types';
import { IScheduleSlot } from './applyScheduleTemplateHelpers';
import { buildScheduleByCycles } from './buildScheduleByCycles';
import { buildScheduleByWeeks } from './buildScheduleByWeeks';

export function buildSchedule(
    method: FillingMethodEnum,
    rows: { start: string; end: string }[],
    startDate: string,
): IScheduleSlot[] {
    if (method === FillingMethodEnum.BY_WEEKS) return buildScheduleByWeeks(rows, startDate);
    if (method === FillingMethodEnum.BY_CUSTOM_CYCLES)
        return buildScheduleByCycles(rows, startDate);
    return [];
}
