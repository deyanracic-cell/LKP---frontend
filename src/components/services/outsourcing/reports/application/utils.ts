import { Dayjs } from "dayjs"
import { getWeekDay } from "modules/weeksday"
import { uuidv4 } from "modules/undersupply"
import {
    IApplicationEmployeeInfo,
    IApplicationEmployeesByDate,
    IAvailableStores,
} from "types"
import {
    IOutsourcingApplications,
    IOutsourcingApplicationsTableRow,
} from "api/outsourcing/types"
import { filterApplicationsByDateAndTask } from "../../utils"

interface IDynamicColumn {
    date: string
    weekday: string
    dayTotals: string
}

interface IInfoAboutEmployees {
    id: string
    employee: string
    timeStart: string
    timeEnd: string
}

interface IBodyRow {
    id: string
    shop: string
    direction: string
    typeWork: string
    gender: string
    dynamicColumns: {
        id: string
        totalPlannedCount: number
        totalFactCount: number
        infoAboutEmployees: IInfoAboutEmployees[]
    }[]
}

export const getStoresName = (
    storesArr: IAvailableStores[],
    selectedStores: string[]
) => {
    if (!selectedStores || selectedStores?.length === 0) {
        return "Все магазины"
    }

    if (selectedStores?.length > 0) {
        return storesArr
            .filter((store) => selectedStores.includes(store.id))
            .map((storeInfo) => storeInfo.value)
            .join(", ")
    }

    return ""
}

export const getDynamicHeaderColumns = (
    applicationEmployees: IApplicationEmployeeInfo[],
    startDate: Dayjs,
    endDate: Dayjs
): IDynamicColumn[] => {
    const columns: IDynamicColumn[] = []
    const dailyTotals: Record<
        string,
        { countFact: number; countPlan: number }
    > = {}

    applicationEmployees.forEach(({ date, employee }) => {
        if (!dailyTotals[date]) {
            dailyTotals[date] = { countFact: 0, countPlan: 0 }
        }

        if (employee.length > 0) {
            dailyTotals[date].countFact++
        }

        dailyTotals[date].countPlan++
    })

    let current = startDate.clone()
    while (current <= endDate) {
        const key = current.format("YYYY-MM-DD")
        const totals = dailyTotals[key] || { countFact: 0, countPlan: 0 }

        columns.push({
            date: current.format("DD.MM"),
            weekday: getWeekDay(current.isoWeekday()).toUpperCase(),
            dayTotals: `${totals.countPlan}/${totals.countFact}`,
        })

        current = current.add(1, "day")
    }

    return columns
}

export const getDynamicBodyColumns = (
    tableData: IOutsourcingApplicationsTableRow[],
    startDate: Dayjs,
    endDate: Dayjs,
    applicationEmployeesByDate: IApplicationEmployeesByDate
): IBodyRow[] => {
    return tableData.map((entry) => {
        const dynamicColumns: IBodyRow["dynamicColumns"] = []

        let current = startDate.clone()
        while (current <= endDate) {
            const dateKey = current.format("YYYY-MM-DD")
            const cell: IOutsourcingApplications = entry[dateKey]

            const filteredEmployees = filterApplicationsByDateAndTask(
                entry,
                cell,
                applicationEmployeesByDate
            )

            let totalPlannedCount = 0
            let totalFactCount = 0
            let infoAboutEmployees: IInfoAboutEmployees[] = []

            if (filteredEmployees.length > 0) {
                totalPlannedCount = filteredEmployees.reduce(
                    (acc, curr) => acc + curr.countPlan,
                    0
                )

                totalFactCount = filteredEmployees.filter(
                    (e) => e.countFact > 0
                ).length

                infoAboutEmployees = filteredEmployees.map((e) => ({
                    id: uuidv4(),
                    employee: e.employee,
                    timeStart: e.timeStart,
                    timeEnd: e.timeEnd,
                }))
            }

            dynamicColumns.push({
                id: uuidv4(),
                totalPlannedCount,
                totalFactCount,
                infoAboutEmployees,
            })

            current = current.add(1, "day")
        }

        return {
            id: uuidv4(),
            shop: entry.shop || "",
            direction: entry.direction || "",
            typeWork: entry.typeWork || "",
            gender: entry.gender || "",
            dynamicColumns,
        }
    })
}
