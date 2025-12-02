import dayjs, { Dayjs } from 'dayjs';

import { IScheduleTableContentApi } from '../../api/scheduleDelivery/types';

/** фильтруем магазины c графиками поставки по магазину мерчандайзера
 * и фильтруем сам график поставки магазина по дате в колонке
 */
export const filterScheduleDeliveryByDate = (
    store: string,
    date: Dayjs,
    schedule?: IScheduleTableContentApi[],
): IScheduleTableContentApi | undefined => {
    const storeData = schedule?.find((el) => el.id === store);

    if (!storeData) {
        return undefined;
    }

    return {
        ...storeData,
        scheduleDelivery: storeData.scheduleDelivery.filter((el) => dayjs(el.date).isSame(date)),
    };
};
