import dayjs, { Dayjs } from 'dayjs';
import { IInfoAboutDelivery, IWeekDay } from 'types';

import 'dayjs/locale/ru';

// рассчитываем дни доставки
export const calculateDeliveryDays = (
    dateFrom: Dayjs | null,
    dayOrder: string[],
    weeksDays: IWeekDay[],
) => {
    if (!dateFrom || !dayOrder) {
        return [];
    }

    const result: string[] = [];
    if (dayOrder.length > 0) {
        dayOrder.forEach((day) => {
            const weekDayNumber = weeksDays.find((d) => {
                return day === d.name;
            })?.number as number;

            const currentDayOfWeek = dateFrom.isoWeekday() || 7; // получаем цифру дня недели от указанной dateFrom

            let deliveryDate = dateFrom.add(weekDayNumber - currentDayOfWeek, 'day');

            // если дата меньше указанной текущей dateFrom, то добавляем неделю
            if (dayjs(deliveryDate).isBefore(dayjs(dateFrom))) {
                deliveryDate = deliveryDate.add(7, 'day');
            }
            result.push(dayjs(deliveryDate).format('YYYY-MM-DD'));
        });
    }

    return result
        .sort((a, b) => {
            return new Date(a).getTime() - new Date(b).getTime();
        })
        .map((day) => {
            const dayjsDate = dayjs(day);
            const weekdayShort = dayjsDate.locale('ru').format('dd');
            const capitalizedWeekday = weekdayShort.charAt(0).toUpperCase() + weekdayShort.slice(1);
            const formattedDate = dayjsDate.format('DD.MM.YYYY');
            return `${capitalizedWeekday} - ${formattedDate}`;
        });
};

// рассчитываем дни доставки для временного графика
export const calculateDeliveryDaysForTemporaryPeriod = (
    dateFrom: Dayjs | null,
    dateTo: Dayjs | null,
    infoAboutDelivery: IInfoAboutDelivery[],
    weeksDays: IWeekDay[],
) => {
    if (!dateFrom || !dateTo || !infoAboutDelivery.length) {
        return [];
    }

    const orderDates: string[] = [];

    infoAboutDelivery.forEach((item) => {
        const deliveryWeekdayNumber = weeksDays.find((d) => d.name === item.delivery)?.number;
        if (!deliveryWeekdayNumber) return;

        const currentIsoWeekday = dateFrom.isoWeekday() || 7; // 1–7 (Пн–Вс)
        const deltaDays = (deliveryWeekdayNumber - currentIsoWeekday + 7) % 7;
        const deliveryDate = dateFrom.add(deltaDays, 'day');

        if (deliveryDate.isBefore(dateFrom) || deliveryDate.isAfter(dateTo)) {
            return;
        }

        const orderDate = deliveryDate.subtract(item.time, 'day');
        orderDates.push(orderDate.format('YYYY-MM-DD'));
    });

    return orderDates
        .sort((a, b) => new Date(a).getTime() - new Date(b).getTime())
        .map((isoDate) => {
            const dayjsDate = dayjs(isoDate);
            const weekdayShort = dayjsDate.locale('ru').format('dd');
            const capitalizedWeekday = weekdayShort.charAt(0).toUpperCase() + weekdayShort.slice(1);
            const formattedDate = dayjsDate.format('DD.MM.YYYY');
            return `${capitalizedWeekday} - ${formattedDate}`;
        });
};
