import React, { useState } from 'react'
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
    { month: 'янв', turnover: 100_000 },
    { month: 'фев', turnover: 300_000 },
    { month: 'мар', turnover: 425_539 },
    { month: 'апр', turnover: 250_000 },
    { month: 'май', turnover: 200_000 },
    { month: 'июн', turnover: 150_000 },
    { month: 'июл', turnover: 50_000 },
    { month: 'авг', turnover: 100_000 },
    { month: 'сен', turnover: 300_000 },
    { month: 'окт', turnover: 200_000 },
    { month: 'ноя', turnover: 150_000 },
    { month: 'дек', turnover: 500_000 },
]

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
    const [selectedBars, setSelectedBars] = useState<string[]>([]) //выбранные столбцы
    const maxTurnover = Math.max(...mockData.map((data) => data.turnover)) //вычисление максимального значения
    const yAxisTicks = calculateYAxisTicks(maxTurnover)
    console.log(yAxisTicks)

    //обработчик клика по столбцу
    const handleBarClick = (data: any) => {
        const { month } = data
        if (selectedBars.includes(month)) {
            setSelectedBars(selectedBars.filter((m) => m !== month)) //удаляем, если уже выбран
        } else {
            setSelectedBars([...selectedBars, month]) //добавляем в выбранные
        }
    }

    //рассчитываем итоговую сумму
    const totalTurnover = selectedBars.length
        ? mockData
              .filter((d) => selectedBars.includes(d.month))
              .reduce((sum, d) => sum + d.turnover, 0)
        : mockData.reduce((sum, d) => sum + d.turnover, 0)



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
                    onChange={(value) => setSelectedYears(value as string[])}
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
                    width={505}
                    height={168}
                    data={mockData}
                    // margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                >
                    {/* <CartesianGrid strokeDasharray="3 3" /> */}
                    <XAxis dataKey="month" tickLine={false} />
                    <YAxis
                        tickCount={3}
                        tickFormatter={formatYAxisTicks}
                        ticks={yAxisTicks}
                        tickLine={false}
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
                        {mockData.map((entry, index) => (
                            <Cell
                                key={`cell-${index}`}
                                fill={
                                    selectedBars.includes(entry.month)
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
