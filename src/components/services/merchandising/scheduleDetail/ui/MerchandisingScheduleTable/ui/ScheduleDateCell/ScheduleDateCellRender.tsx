import { IScheduleTableContentApi } from 'api/scheduleDelivery/types';
import { Dayjs } from 'dayjs';
import { IWorkingHour } from 'types/merchandisingScheduleDetail';

import { ScheduleDateCellContainer } from './ScheduleDateCellContainer';

interface IRenderScheduleCellProps {
    date: Dayjs;
    storesWithScheduleDelivery?: IScheduleTableContentApi[];
}

export function ScheduleDateCellRender({
    date,
    storesWithScheduleDelivery,
}: IRenderScheduleCellProps) {
    return (_value: IWorkingHour | undefined, record: IWorkingHour) => (
        <ScheduleDateCellContainer
            record={record}
            date={date}
            storesWithScheduleDelivery={storesWithScheduleDelivery}
        />
    );
}
