import { IOutsourcingPlanFactReportRow } from 'api/outsourcing/types'
import dayjs from 'dayjs'
import { useMemo } from 'react'
import { DateFormat, IOutsourcingPlanFactTemplProps } from 'types'

export const PlanFactTemplate: React.FC<
    IOutsourcingPlanFactTemplProps
> = (props: IOutsourcingPlanFactTemplProps) => {
    const columns = useMemo(() => {
        const columns = []

        let day1 = new Date(props.dateFrom).getDate()
        const day2 = new Date(props.dateTo).getDate()

        while (day1 <= day2) {
            columns.push(<th style={{ width: '30px' }}>{day1.toString()}</th>)
            day1++
        }

        return columns
    }, [props.dateFrom, props.dateTo])

    return (
        <div className="print-tamplate ">
            <h2>Расхождение план-факт</h2>
            
        </div>
    )
}
