import { memo } from 'react';
import { useSelector } from 'react-redux';

import { IScheduleTableContentApi } from 'api/scheduleDelivery/types';
import dayjs, { Dayjs } from 'dayjs';
import { getScheduleByWorkingHourGuidAndDay } from 'selectors/merchandising/merchandisingScheduleDetailPageSelectors';
import { IWorkingHour } from 'types/merchandisingScheduleDetail';
import { filterScheduleDeliveryByDate } from 'utils/merchandising/filterScheduleDeliveryByDate';

import { ScheduleDateCell } from './ScheduleDateCell';

export const ScheduleDateCellContainer = memo(
    ({
        record,
        date,
        storesWithScheduleDelivery,
    }: {
        record: IWorkingHour;
        date: Dayjs;
        storesWithScheduleDelivery?: IScheduleTableContentApi[];
    }) => {
        const dayNumber = dayjs(date).date();

        const daySchedule = useSelector(getScheduleByWorkingHourGuidAndDay(record.guid, dayNumber));

        const storeWithScheduleDelivery = filterScheduleDeliveryByDate(
            record.store,
            date,
            storesWithScheduleDelivery,
        );

        return (
            <ScheduleDateCell
                storeWithScheduleDelivery={storeWithScheduleDelivery}
                workingHourScheduleItem={daySchedule}
                workingHourGUID={record.guid}
                dayNumber={dayNumber}
                date={date}
            />
        );
    },
);
