import { IOutsourcingSheetCompletedReportProps } from 'types'
import { SheetCompletesTemplate } from './template'

export const OutsourcingSheetCompletedReportBody: React.FC<
    IOutsourcingSheetCompletedReportProps
> = (props: IOutsourcingSheetCompletedReportProps) => {
    let key = 0
    return (
        <>
            {props.reportResult  && props.reportResult.reports.length !== 0 ? (
                props.reportResult.reports.map((report) => {
                    key++
                    return (
                        <SheetCompletesTemplate
                            key={key}
                            dateFrom={props.reportResult ? props.reportResult.dateFrom : new Date()}
                            dateTo={props.reportResult ? props.reportResult.dateTo : new Date()}
                            data={report}
                        />
                    )
                })
            ) : (
                <div>Нет данных</div>
            )}
        </>
    )
}
