import { Spin } from "antd/lib"
import { widgetsApi } from "api/widgets/api"
import { ITurnoverReportData } from "api/widgets/types"
import { TurnoverReportComponent } from "components/widgets/commodityCirculationReport"
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { mockTurnoverReportDate } from "components/widgets/commodityCirculationReport/const" // моковые данные
import dayjs from "dayjs"
import { useCallback, useState } from "react"
import { useSelector } from "react-redux"
import { IRootState } from "redux/reducers/state"

export const TurnoverReportContainer: React.FC = () => {
    const currentYear = dayjs().year()
    const supplierId = useSelector((state: IRootState) => {
        return state.user.currentSupplier.id
    })
    const [selectedBars, setSelectedBars] = useState<ITurnoverReportData[]>([]) // выбранные столбцы
    const [selectedYears, setSelectedYears] = useState([
        String(currentYear - 1),
    ])
    const { data: turnoverReportData, isLoading } =
        widgetsApi.endpoints.getTurnoverReport.useQuery({
            supplierId,
            dateStart: `${currentYear - 3}-01-01`,
            dateEnd: `${currentYear}-01-01`,
        })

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
        <Spin spinning={isLoading}>
            <TurnoverReportComponent
                turnoverReportData={turnoverReportData?.data || []}
                // turnoverReportData={mockTurnoverReportDate || []} // моковые данные
                currentYear={currentYear}
                handleBarClick={handleBarClick}
                selectedBars={selectedBars}
                selectedYears={selectedYears}
                setSelectedYears={setSelectedYears}
            />
        </Spin>
    )
}
