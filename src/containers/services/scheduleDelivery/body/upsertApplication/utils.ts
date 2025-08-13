import dayjs, { Dayjs } from "dayjs"
import "dayjs/locale/ru"
import { IWeekDay } from "types"

// рассчитываем дни доставки
export const calculateDeliveryDays = (
    dateFrom: Dayjs | null,
    dayOrder: string[],
    itemsOrderDays: { [key: string]: number },
    weeksDays: IWeekDay[]
) => {
    if (!dateFrom || !dayOrder || !itemsOrderDays) {
        return []
    }
    const orderDays: string[] = []
    if (Object.keys(itemsOrderDays).length === dayOrder.length) {
        dayOrder.forEach((day) => {
            const weekDayNumber = weeksDays.find((d) => {
                return day === d.name
            })?.number as number

            const currentDayOfWeek = dateFrom.isoWeekday() || 7 // получаем цифру дня недели от указанной dateFrom

            let deliveryDate = dateFrom.add(
                weekDayNumber - currentDayOfWeek,
                "day"
            )

            // если дата меньше указанной текущей dateFrom, то добавляем неделю
            if (dayjs(deliveryDate).isBefore(dayjs(dateFrom))) {
                deliveryDate = deliveryDate.add(7, "day")
            }
            orderDays.push(dayjs(deliveryDate).format("YYYY-MM-DD"))
        })
    }

    return orderDays
        .sort((a, b) => {
            return new Date(a).getTime() - new Date(b).getTime()
        })
        .map((day) => {
            const dayjsDate = dayjs(day)
            const weekdayShort = dayjsDate.locale("ru").format("dd")
            const capitalizedWeekday =
                weekdayShort.charAt(0).toUpperCase() + weekdayShort.slice(1)
            const formattedDate = dayjsDate.format("DD.MM.YYYY")
            return `${capitalizedWeekday} - ${formattedDate}`
        })
}
