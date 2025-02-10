import dayjs, { Dayjs } from "dayjs"
import "dayjs/locale/ru"
import { IWeekDay } from "types"

// рассчитываем дни доставки
export const calculateDeliveryDays = (
    dateFrom: Dayjs | null,
    dayDelivery: string[],
    itemsOrderDays: { [key: string]: number },
    weeksDays: IWeekDay[]
) => {
    if (!dateFrom || !dayDelivery || !itemsOrderDays) {
        return []
    }
    const deliveryDays: string[] = []
    if (Object.keys(itemsOrderDays).length === dayDelivery.length) {
        dayDelivery.forEach((day) => {
            const weekDayNumber = weeksDays.find((d) => {
                return day === d.name
            })?.number as number //  получаем цифру дня недели 1-7

            const currentDayOfWeek = dateFrom.isoWeekday() || 7 // получаем цифру дня недели от указанной dateFrom

            const currentNumberOfDaysDeforeOrder = Number(itemsOrderDays[day]) // получаем указанное количество дней до заказа
            // хочу узнать дату отправки
            let deliveryDate = dateFrom.add(
                weekDayNumber -
                    currentDayOfWeek -
                    currentNumberOfDaysDeforeOrder,
                "day"
            )

            // если дата меньше указанной текущей dateFrom, то добавляем неделю
            if (dayjs(deliveryDate).isBefore(dayjs(dateFrom))) {
                deliveryDate = deliveryDate.add(7, "day")
            }
            deliveryDays.push(dayjs(deliveryDate).format("YYYY-MM-DD"))
        })
    }

    // return deliveryDays
    //     .sort((a, b) => {
    //         return new Date(a).getTime() - new Date(b).getTime()
    //     })
    //     .map((day) => {
    //         return dayjs(day).format("DD.MM.YYYY")
    //     })
    // cортируем даты и добавляем день недели
    return deliveryDays
        .sort((a, b) => {
            return new Date(a).getTime() - new Date(b).getTime()
        }) // cортируем по дате
        .map((day) => {
            const dayjsDate = dayjs(day)
            const weekdayShort = dayjsDate.locale("ru").format("dd") // получаем сокращенное название дня недели
            const capitalizedWeekday =
                weekdayShort.charAt(0).toUpperCase() + weekdayShort.slice(1) // делаем первую букву заглавной
            const formattedDate = dayjsDate.format("DD.MM.YYYY") // форматируем дату
            return `${capitalizedWeekday} - ${formattedDate}` // возвращаем строку с днем недели и датой
        })
}
