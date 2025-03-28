import { Spin } from "antd/lib"
import { widgetsApi } from "api/widgets/api"
import { ITurnoverReportData } from "api/widgets/types"
import { TurnoverReportComponent } from "components/widgets/commodityCirculationReport"
// eslint-disable-next-line @typescript-eslint/no-unused-vars
// import { mockTurnoverReportDate } from "containers/widgets/commodityCirculationReport/turnoverReport/const" // моковые данные
import dayjs from "dayjs"
import { useCallback, useEffect, useState } from "react"
import { useSelector, shallowEqual } from "react-redux"
import { IRootState } from "redux/reducers/state"
import { menuSelector } from "selectors"
import { useLocation } from "react-router-dom"
import { useTurnoverWidth } from "containers/widgets/commodityCirculationReport/turnoverReport/useTurnoverWidth"
import { useResize } from "hooks/useResize"
import { useTurnoverData } from "./useTurnoverData"

export const TurnoverReportContainer: React.FC = () => {
    const location = useLocation()
    const currentYear = dayjs().year()
    const menuState = useSelector(menuSelector(location.pathname), shallowEqual)
    const supplierId = useSelector((state: IRootState) => {
        return state.user.currentSupplier.id
    })
    const [selectedBars, setSelectedBars] = useState<ITurnoverReportData[]>([]) // выбранные столбцы
    const [selectedYears, setSelectedYears] = useState([
        String(currentYear - 1),
    ])
    const {
        data: turnoverReportData,
        isLoading,
        isFetching,
    } = widgetsApi.endpoints.getTurnoverReport.useQuery({
        supplierId,
        dateStart: `${currentYear - 3}-01-01`,
        dateEnd: `${currentYear}-01-01`,
    })

    const [hoveredBarId, setHoveredBarId] = useState<number | null>(null)
    const { filteredData, yAxisTicks, totalTurnover } = useTurnoverData(
        turnoverReportData?.data || [],
        selectedYears,
        selectedBars
    )
    const { currentWidth } = useResize()
    const { turnoverContainerWidth, barChartWidth } = useTurnoverWidth(
        currentWidth,
        menuState.menuFold,
        filteredData
    )

    // сбрасываем выбранные bars если год удален из выбора
    useEffect(() => {
        const filteredBarsYears = selectedBars.filter((bar) => {
            return selectedYears.includes(bar.year)
        })
        setSelectedBars(filteredBarsYears)
    }, [selectedYears])

    // сбрасываем значения bars и years если изменился текущий supplier
    useEffect(() => {
        setSelectedBars([])
        setSelectedYears([String(currentYear - 1)])
    }, [supplierId])

    // обработчик клика по столбцу
    const handleBarClick = useCallback(
        (data: ITurnoverReportData) => {
            const { month, year, turnover, id } = data
            if (
                selectedBars.some((b) => {
                    return b.month === month && b.year === year
                })
            ) {
                setSelectedBars(
                    selectedBars.filter((m) => {
                        return !(m.month === month && m.year === year)
                    })
                ) // удаляем, если уже выбран
            } else {
                setSelectedBars([
                    ...selectedBars,
                    { month, year, turnover, id },
                ]) // добавляем в выбранные
            }
        },
        [selectedBars, setSelectedBars]
    )
    return (
        <Spin spinning={isLoading || isFetching}>
            <TurnoverReportComponent
                turnoverContainerWidth={turnoverContainerWidth}
                currentYear={currentYear}
                setSelectedYears={setSelectedYears}
                totalTurnover={totalTurnover}
                barChartWidth={barChartWidth}
                filteredData={filteredData}
                yAxisTicks={yAxisTicks}
                handleBarClick={handleBarClick}
                setHoveredBarId={setHoveredBarId}
                selectedBars={selectedBars}
                hoveredBarId={hoveredBarId}
            />
        </Spin>
    )
}
