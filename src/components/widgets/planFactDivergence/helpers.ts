import dayjs from "dayjs"
import { DateFormat } from "types"
import { IDayPlanFact, IRowPlanFact } from "api/widgets/types"

export const createMonthsArr = () => {
    return new Array(12)
        .fill(1)
        .map((_, idx) =>
            dayjs()
                .startOf("month")
                .add(-idx, "month")
                .locale("ru")
                .format(DateFormat.toServerString)
        )
}

export const flatAllDaysOfStores = (arr: IRowPlanFact[]) => {
    return arr
        .map((st) => st.days)
        .flat()
        .reduce((acc, curr) => {
            if (acc.find((el) => el.date === curr.date)) {
                // eslint-disable-next-line no-param-reassign
                acc = acc.map((el) =>
                    el.date === curr.date
                        ? {
                              date: el.date,
                              employeeFact: el.employeeFact + curr.employeeFact,
                              employeePlan: el.employeePlan + curr.employeePlan,
                              hoursFact: el.hoursFact + curr.hoursFact,
                              hoursPlan: el.hoursPlan + curr.hoursPlan,
                          }
                        : el
                )
            } else {
                acc.push(curr)
            }
            return acc
        }, [] as IDayPlanFact[])
}

export const createDatesArr = (dateFrom: string, data: IDayPlanFact[]) => {
    const arrOfDates = []
    let factHours = 0
    let planHours = 0
    let provision = ""
    const endDate = dayjs(dateFrom).daysInMonth()

    for (let i = 0; i < endDate; i++) {
        const newDate = dayjs(dateFrom)
            .startOf("month")
            .add(i, "days")
            .format(DateFormat.toServerString)
        const el = (data || []).find((e) => e.date === newDate)
        const elFact = el?.hoursFact || 0
        const elPlan = el?.hoursPlan || 0
        factHours += elFact
        planHours += elPlan
        provision =
            elFact && elPlan
                ? `${(100 * (Number(elFact) / Number(elPlan))).toFixed(2)}%`
                : "0%"

        arrOfDates.push({
            hoursFact: 0,
            hoursPlan: 0,
            ...el,
            date: dayjs(newDate, DateFormat.toServerString)
                .locale("ru")
                .format("DD MMM YYYY"),
            provision,
        })
    }

    let diffHours: number | string = factHours - planHours
    diffHours = `${diffHours % 1 ? diffHours.toFixed(2) : diffHours} ч`
    const provisionData =
        factHours && planHours
            ? `${(100 * (Number(factHours) / Number(planHours))).toFixed(2)}%`
            : "0%"

    return { arrOfDates, diffHours, provisionData }
}
