import { IOutsourcingSheetCompletedReportProps } from 'types'
import { SheetCompletesTemplate } from './template'
import { PageTop, PageBottom, PageBreak } from "@fileforge/react-print"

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
                        <PageTop><SheetCompletesTemplate
                            key={key}
                            dateFrom={props.reportResult ? props.reportResult.dateFrom : new Date()}
                            dateTo={props.reportResult ? props.reportResult.dateTo : new Date()}
                            supplier={props.supplier}
                            data={report}
                        /></PageTop>
                    )
                })
            ) : (
                <div>Нет данных</div>
            )}
        </>
    )
}
