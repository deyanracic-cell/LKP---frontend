import { ITurnoverReportData } from "api/widgets/types"

export interface ITurnoverReportComponent {
    currentYear: number
    turnoverReportData: ITurnoverReportData[] | []
    handleBarClick: (data: ITurnoverReportData) => void
    selectedBars: ITurnoverReportData[]
    selectedYears: string[]
    setSelectedYears: React.Dispatch<React.SetStateAction<string[]>>
}
