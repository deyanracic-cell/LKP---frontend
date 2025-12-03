import { IScheduleTableContentApi } from '../../api/scheduleDelivery/types';

export type GroupedStoresWithScheduleDeliveryByDate = Record<string, IScheduleTableContentApi[]>;

export function groupStoresWithScheduleDeliveryByDate(
    data: IScheduleTableContentApi[] = [],
): GroupedStoresWithScheduleDeliveryByDate {
    const result: GroupedStoresWithScheduleDeliveryByDate = {};

    data.forEach((store) => {
        (store.scheduleDelivery ?? []).forEach((deliveryItem) => {
            const date = deliveryItem?.date;
            if (!date) return;

            if (!result[date]) {
                result[date] = [];
            }

            result[date].push({ ...store });
        });
    });

    return result;
}
