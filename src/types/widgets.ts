import { ITurnoverReportData } from 'api/widgets/types';

export interface ITurnoverReportComponent {
    turnoverContainerWidth: number;
    currentYear: number;
    setSelectedYears: React.Dispatch<React.SetStateAction<string[]>>;
    totalTurnover: number;
    barChartWidth: number;
    filteredData: ITurnoverReportData[];
    yAxisTicks: number[];
    handleBarClick: (data: ITurnoverReportData) => void;
    setHoveredBarId: React.Dispatch<React.SetStateAction<number | null>>;
    selectedBars: ITurnoverReportData[];
    hoveredBarId: number | null;
}
