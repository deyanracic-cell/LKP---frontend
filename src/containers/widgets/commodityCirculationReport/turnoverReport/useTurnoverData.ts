import { useMemo } from "react"
import { ITurnoverReportData } from "api/widgets/types"
import { calculateYAxisTicks } from "../../../../components/widgets/commodityCirculationReport/helpers"

export const useTurnoverData = (
    turnoverReportData: ITurnoverReportData[],
    selectedYears: string[],
    selectedBars: ITurnoverReportData[]
) => {
    const filteredData = useMemo(() => {
        return turnoverReportData.filter((data) => {
            return selectedYears.includes(data.year)
        })
    }, [turnoverReportData, selectedYears])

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
