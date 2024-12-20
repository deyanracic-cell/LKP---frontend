import React, { useEffect, useMemo, useState } from 'react'
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    Cell,
} from 'recharts'
import { Select } from 'antd'
import './styles.css'
import { ReactComponent as BtnArrowIcon } from '../../../icons/btn-arrow-icon.svg'


const { Option } = Select

//моковые данные
const mockData = [ 
    { month: "янв", turnover: 100000, year: "2022" }, 
    { month: "фев", turnover: 300000, year: "2022" }, 
    { month: "мар", turnover: 425539, year: "2022" }, 
    { month: "апр", turnover: 250000, year: "2022" }, 
    { month: "май", turnover: 200000, year: "2022" }, 
    { month: "июн", turnover: 150000, year: "2022" }, 
    { month: "июл", turnover: 50000, year: "2022" }, 
    { month: "авг", turnover: 100000, year: "2022" }, 
    { month: "сен", turnover: 300000, year: "2022" }, 
    { month: "окт", turnover: 200000, year: "2022" }, 
    { month: "ноя", turnover: 150000, year: "2022" }, 
    { month: "дек", turnover: 500000, year: "2022" }, 
    { month: "янв", turnover: 200000, year: "2023" }, 
    { month: "фев", turnover: 350000, year: "2023" }, 
    { month: "мар", turnover: 500000, year: "2023" }, 
    { month: "апр", turnover: 300000, year: "2023" }, 
    { month: "май", turnover: 250000, year: "2023" }, 
    { month: "июн", turnover: 200000, year: "2023" }, 
    { month: "июл", turnover: 100000, year: "2023" }, 
    { month: "авг", turnover: 150000, year: "2023" }, 
    { month: "сен", turnover: 400000, year: "2023" }, 
    { month: "окт", turnover: 300000, year: "2023" }, 
    { month: "ноя", turnover: 200000, year: "2023" }, 
    { month: "дек", turnover: 600000, year: "2023" }, 
    { month: "янв", turnover: 300000, year: "2024" }, 
    { month: "фев", turnover: 400000, year: "2024" }, 
    { month: "мар", turnover: 525000, year: "2024" }, 
    { month: "апр", turnover: 350000, year: "2024" }, 
    { month: "май", turnover: 300000, year: "2024" }, 
    { month: "июн", turnover: 250000, year: "2024" }, 
    { month: "июл", turnover: 150000, year: "2024" }, 
    { month: "авг", turnover: 200000, year: "2024" }, 
    { month: "сен", turnover: 450000, year: "2024" }, 
    { month: "окт", turnover: 350000, year: "2024" }, 
    { month: "ноя", turnover: 300000, year: "2024" }, 
    { month: "дек", turnover: 7000000, year: "2024" }, 
];

//форматирование значений для оси Y
const formatYAxisTicks = (value: number): string => {
    if(value >= 1_000_000){
        const millions = Math.floor(value / 1_000_000)
        const thousands = Math.floor((value % 1_000_000) / 1_000)

        return `${millions} млн. ${thousands > 0 ? thousands + ' тыс.' : ''}`
    } else if(value >= 1000){
        return `${value / 1_000} тыс.`
    } else {
        return `${value} руб.`
    }
}

//расчет значений оси Y
const calculateYAxisTicks = (maxValue: number): number[] => {
    if(maxValue <= 100_000){
        return [1_000, 50_000, 100_000]
    } else if(maxValue <= 1_000_000){
        return [100_000, 500_000, 1_000_000]
    } else if(maxValue <= 4_000_000){
        return [500_000, 2_000_000, 4_000_000]
    } else if(maxValue <= 10_000_000){
        return [1_000_000, 2_000_000, 10_000_000]
    } else if(maxValue <= 20_000_000){
        return [5_000_000, 10_000_000, 20_000_000]
    } else {
        const step1 = Math.ceil(maxValue * 0.2)
        const step2 = Math.ceil(maxValue * 0.5)
        const step3 = maxValue
        return [step1, step2, step3]
    }
}

export const CommodityCirculationComponent: React.FC = () => {
    const [selectedYears, setSelectedYears] = useState(['2024'])
    const [selectedBars, setSelectedBars] = useState<
        { month: string; year: string; turnover: number }[]
    >([]) //выбранные столбцы

    const filterData = useMemo(() => {
        return mockData.filter((data: any) => selectedYears.includes(data.year))
    }, [mockData, selectedYears])

    //вычисление максимального значения
    const maxTurnover = useMemo(() => {
        return Math.max(...filterData.map((data) => data.turnover))
    }, [filterData])
    
    const yAxisTicks = useMemo(() => {
        return calculateYAxisTicks(maxTurnover)
    }, [mockData, selectedYears])

    //обработчик клика по столбцу
    const handleBarClick = (data: any) => {
        const { month, year, turnover } = data
        if (selectedBars.some((b) => b.month === month && b.year === year)) {
            setSelectedBars(
                selectedBars.filter(
                    (m) => !(m.month === month && m.year === year)
                )
            ) //удаляем, если уже выбран
        } else {
            setSelectedBars([...selectedBars, { month, year, turnover }]) //добавляем в выбранные
        }
    }

    const totalTurnover = useMemo(() => {
        return selectedBars.length
            ? selectedBars.reduce((acc, curr) => acc + curr.turnover, 0)
            : filterData.reduce((sum, d) => sum + d.turnover, 0)
    }, [filterData, selectedBars])

    return (
        <div className="CommodityCirculationComponent">
            <div className="CommodityCirculationComponent__header">
                <h3 className="CommodityCirculationComponent__title">
                    Товарооборот
                </h3>
                <Select
                    className="CommodityCirculationComponent__select"
                    mode="multiple"
                    defaultValue={['2024']}
                    onChange={(value) => {
                        setSelectedYears(value as string[])
                    }}
                >
                    <Option value="2022">2022</Option>
                    <Option value="2023">2023</Option>
                    <Option value="2024">2024</Option>
                </Select>
            </div>
            <div className="CommodityCirculationComponent__main-header">
                <p className="CommodityCirculationComponent__sum">
                    {totalTurnover.toLocaleString()}₽
                </p>
                <button
                    className="CommodityCirculationComponent__btn"
                    onClick={() => console.log('dowload document')}
                >
                    <p className="CommodityCirculationComponent__btn-text">
                        Подробный отчет
                    </p>
                    <BtnArrowIcon className="CommodityCirculationComponent__btn-icon" />
                </button>
            </div>
            <div className="CommodityCirculationComponent__container">
                <BarChart
                    className="CommodityCirculationComponent__barChart"
                    width={
                        filterData.length / 12 === 3
                            ? 1515
                            : filterData.length / 12 === 2
                            ? 1010
                            : 505
                    }
                    height={168}
                    data={filterData}
                    // margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                >
                    {/* <CartesianGrid strokeDasharray="3 3" /> */}
                    <XAxis
                        dataKey="month"
                        tickLine={false}
                        className="CommodityCirculationComponent__XAxis"
                    />
                    <YAxis
                        tickCount={3}
                        tickFormatter={formatYAxisTicks}
                        ticks={yAxisTicks}
                        tickLine={false}
                        className="CommodityCirculationComponent__YAxis"
                        minTickGap={1}
                        // width={30}
                    />
                    <Tooltip
                        formatter={(value: number) =>
                            `${value.toLocaleString()}₽`
                        }
                    />
                    {/* <Legend /> */}
                    <Bar
                        className="CommodityCirculationComponent__bar"
                        dataKey="turnover"
                        fill="#82ca9d"
                        onClick={handleBarClick}
                        isAnimationActive={false}
                    >
                        {filterData.map((entry, index) => (
                            <Cell
                                className="CommodityCirculationComponent__cell"
                                key={`cell-${index}`}
                                fill={
                                    selectedBars.filter(
                                        (b) =>
                                            b.month === entry.month &&
                                            b.year === entry.year
                                    ).length
                                        ? '#72A534'
                                        : '#82ca9d'
                                }
                            />
                        ))}
                    </Bar>
                </BarChart>
            </div>
        </div>
    )
}
