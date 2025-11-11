import { getWeekDay, getWeekNumber } from 'modules/weeksday';
import { IInfoAboutDelivery, IScheduleDeliveryDays } from 'types';

import { IDeliveryTimeList } from 'containers/services/scheduleDelivery/body/upsertApplication';

interface IItemsOrderDays {
    [key: string]: string;
}

export const convertDeliveryTimeToFieldsValue = (
    deliveryTime: IDeliveryTimeList[],
): IItemsOrderDays => {
    return deliveryTime.reduce((acc, elOfArr) => {
        const { name, orderDays } = elOfArr;
        acc[name] = String(orderDays);

        return acc;
    }, {} as IItemsOrderDays);
};

export const convertDeliveryDaysToFieldsValue = (
    deliveryDays: IScheduleDeliveryDays[],
): IItemsOrderDays => {
    return deliveryDays.reduce((acc, elOfArr) => {
        const { day, orderDays } = elOfArr;
        acc[day] = String(orderDays);

        return acc;
    }, {} as IItemsOrderDays);
};

const dayNameToIdx = (name: string) => (getWeekNumber(name) - 1 + 7) % 7;
const idxToDayName = (idx: number) => getWeekDay(idx);

export const calcOrderFromDelivery = (deliveryNames: string[], itemsOrderDays: IItemsOrderDays) => {
    const result: string[] = [];
    const infoAboutDeliveryArr: IInfoAboutDelivery[] = [];

    deliveryNames.forEach((dName) => {
        const daysBefore = itemsOrderDays[dName];

        if (daysBefore) {
            const infoAboutDelivery: IInfoAboutDelivery = {
                delivery: dName,
                time: Number(daysBefore),
                order: '',
            };

            const idx = dayNameToIdx(dName);
            const orderIdx = (idx - (Number(daysBefore) % 7) + 7) % 7;
            const day = idxToDayName(orderIdx + 1);
            infoAboutDelivery.order = day;
            result.push(day);
            infoAboutDeliveryArr.push(infoAboutDelivery);
        }
    });

    return {
        dayOrder: Array.from(new Set(result)),
        infoAboutDelivery: infoAboutDeliveryArr,
    };
};

export const calcDeliveryFromOrder = (orderNames: string[], itemsOrderDays: IItemsOrderDays) => {
    const result: string[] = [];
    const infoAboutDeliveryArr: IInfoAboutDelivery[] = [];

    orderNames.forEach((dName) => {
        const daysAfter = itemsOrderDays[dName];

        if (daysAfter) {
            const infoAboutDelivery: IInfoAboutDelivery = {
                order: dName,
                time: Number(daysAfter),
                delivery: '',
            };

            const idx = dayNameToIdx(dName);
            const orderIdx = (idx + (Number(daysAfter) % 7) + 7) % 7;
            const day = idxToDayName(orderIdx + 1);
            infoAboutDelivery.delivery = day;
            result.push(day);
            infoAboutDeliveryArr.push(infoAboutDelivery);
        }
    });

    return {
        dayDelivery: Array.from(new Set(result)),
        infoAboutDelivery: infoAboutDeliveryArr,
    };
};
