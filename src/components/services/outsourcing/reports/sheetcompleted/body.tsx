import { IOutsourcingSheetCompletedReportProps } from 'types'
import { SheetCompletesTemplate } from './template'
import { PageTop, PageBottom, PageBreak } from "@fileforge/react-print"
import { printPage } from 'modules/print/utils'

export const OutsourcingSheetCompletedReportBody: React.FC<
    IOutsourcingSheetCompletedReportProps
> = (props: IOutsourcingSheetCompletedReportProps) => {
    let key = 0
//     const html = <>
//     {props.reportResult  && props.reportResult.reports.length !== 0 ? (
//         props.reportResult.reports.map((report) => {
//             key++
//             return (
//                 <PageTop><SheetCompletesTemplate
//                     key={key}
//                     dateFrom={props.reportResult ? props.reportResult.dateFrom : new Date()}
//                     dateTo={props.reportResult ? props.reportResult.dateTo : new Date()}
//                     supplier={props.supplier}
//                     data={report}
//                 /></PageTop>
//             )
//         })
//     ) : (
//         <div>Нет данных</div>
//     )}
// </>
//     printPage('Реестр ПН', html)
    return (
        <>
            {props.reportResult  && props.reportResult.reports.length !== 0 ? (
                props.reportResult.reports.map((report) => {
                    key++
                    return (
                        <PageBreak><SheetCompletesTemplate
                            key={key}
                            dateFrom={props.reportResult ? props.reportResult.dateFrom : new Date()}
                            dateTo={props.reportResult ? props.reportResult.dateTo : new Date()}
                            supplier={props.supplier}
                            data={report}
                        /></PageBreak>
                    )
                })
            ) : (
                <div>Нет данных</div>
            )}
        </>
    )
}
