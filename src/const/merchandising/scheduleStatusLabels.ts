import { IScheduleStatusEnum } from '../../types/merchandisingSchedule';

export const scheduleStatusLabels: Record<IScheduleStatusEnum, string> = {
    [IScheduleStatusEnum.Preview]: 'Ознакомление',
    [IScheduleStatusEnum.InProgress]: 'В работе',
    [IScheduleStatusEnum.ReworkRequired]: 'Требуется доработка',
    [IScheduleStatusEnum.Creation]: 'Создание',
    [IScheduleStatusEnum.Revised]: 'Доработан',
    [IScheduleStatusEnum.NotExported]: 'Не выгружен',
};
