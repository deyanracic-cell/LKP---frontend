import dayjs from "dayjs"
import { DateFormat } from "types"
import { IDayPlanFact, IRowPlanFact } from "api/widgets/types"

export const createYearsArr = () => {
    return new Array(4)
        .fill(1)
        .map((_, idx) =>
            dayjs()
                .startOf("year")
                .add(-idx, "year")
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

    for (let i = 0; i < 12; i++) {
        const start = dayjs(dateFrom).startOf("month").add(i, "month")
        const end = dayjs(dateFrom).endOf("month").add(i, "month")
        const elems = (data || []).filter((e) =>
            dayjs(e.date).isBetween(start, end)
        )
        const finalEl = elems.reduce(
            (acc, el) => {
                acc.hoursFact += el.hoursFact
                acc.hoursFact =
                    acc.hoursFact % 1
                        ? Number(acc.hoursFact.toFixed(2))
                        : acc.hoursFact
                acc.hoursPlan += el.hoursPlan
                acc.hoursPlan =
                    acc.hoursPlan % 1
                        ? Number(acc.hoursPlan.toFixed(2))
                        : acc.hoursPlan
                return acc
            },
            { hoursFact: 0, hoursPlan: 0, date: start, provision: "" }
        )
        const elFact = finalEl?.hoursFact || 0
        const elPlan = finalEl?.hoursPlan || 0
        factHours += elFact
        planHours += elPlan
        provision =
            elFact && elPlan
                ? `${(100 * (Number(elFact) / Number(elPlan))).toFixed(2)}%`
                : "0%"

        arrOfDates.push({
            ...finalEl,
            date: dayjs(start, DateFormat.toServerString)
                .locale("ru")
                .format("MMM"),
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
