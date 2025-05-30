import { useMemo } from "react"
import dayjs from "dayjs"
import { ITurnoverReportData } from "api/widgets/types"
import { calculateYAxisTicks } from "components/widgets/commodityCirculationReport/helpers"

export const useTurnoverData = (
    turnoverReportData: ITurnoverReportData[],
    selectedYears: string[],
    selectedBars: ITurnoverReportData[]
) => {
    let filteredData = useMemo(() => {
        return turnoverReportData.filter((data) => {
            return selectedYears.includes(data.year)
        })
    }, [turnoverReportData, selectedYears])

    const currentYear = String(dayjs().year())

    if (
        selectedYears.length === 1 &&
        selectedYears[0] === currentYear &&
        filteredData.length !== 12
    ) {
        const restMonths: ITurnoverReportData[] = new Array(
            12 - filteredData.length
        )
            .fill(1)
            .map((_, idx) => {
                return {
                    id: dayjs()
                        .startOf("year")
                        .add(filteredData.length + idx, "month")
                        .format("YYYY-MM-DD"),
                    month: dayjs()
                        .startOf("year")
                        .add(filteredData.length + idx, "month")
                        .locale("ru")
                        .format("MMM"),
                    turnover: 0,
                    year: currentYear,
                }
            })

        filteredData = [...filteredData, ...restMonths]
    }

    const maxTurnover = useMemo(() => {
        return Math.max(
            ...filteredData.map((data) => {
                return data.turnover
            })
        )
    }, [filteredData])

    const yAxisTicks = useMemo(() => {
        return calculateYAxisTicks(maxTurnover)
    }, [maxTurnover])

    const totalTurnover = useMemo(() => {
        return selectedBars.length
            ? selectedBars.reduce((acc, curr) => {
                  return acc + curr.turnover
              }, 0)
            : filteredData.reduce((sum, d) => {
                  return sum + d.turnover
              }, 0)
    }, [filteredData, selectedBars])

    return {
        filteredData,
        maxTurnover,
        yAxisTicks,
        totalTurnover,
    }
}
