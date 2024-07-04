import { IOutsourcingSheetCompletedReportProps } from 'types'
import { SheetCompletesTemplate } from './template'
import { Button, Space } from 'antd'
import { ReactComponent as PrintIcon } from 'icons/print.svg'
// import { PageTop, PageBottom, PageBreak } from "@fileforge/react-print"
// import { printPage } from 'modules/print/utils'

export const OutsourcingSheetCompletedReportBody: React.FC<
    IOutsourcingSheetCompletedReportProps
> = (props: IOutsourcingSheetCompletedReportProps) => {
    let key = 0
    //     const html = <>
    //     {props.reportResult  && props.reportResult.reports.length !== 0 ? (
    //         props.reportResult.reports.map((report) => {
    //             key++
    //             return (
    //                 <SheetCompletesTemplate
    //                     key={'key_'+key}
    //                     dateFrom={props.reportResult ? props.reportResult.dateFrom : new Date()}
    //                     dateTo={props.reportResult ? props.reportResult.dateTo : new Date()}
    //                     supplier={props.supplier}
    //                     data={report}
    //                 />
    //             )
    //         })
    //     ) : (
    //         <div>Нет данных</div>
    //     )}
    // </>
    //     printPage('Реестр ПН', html)
    return (
        <>
            {props.reportResult && props.reportResult.reports.length !== 0 ? (
                props.reportResult.reports.map((report) => {
                    key++
                    const template = <SheetCompletesTemplate
                                key={key}
                                dateFrom={
                                    props.reportResult
                                        ? props.reportResult.dateFrom
                                        : new Date()
                                }
                                dateTo={
                                    props.reportResult
                                        ? props.reportResult.dateTo
                                        : new Date()
                                }
                                supplier={props.supplier}
                                data={report}
                            />
                    return (
                        <>
                            <Button
                                className="primary"
                                onClick={() => {
                                    props.printTemplate(template)
                                }}
                            >
                                <Space align="baseline">
                                    <PrintIcon /> Печатать
                                </Space>
                            </Button>
                            <SheetCompletesTemplate
                                key={key}
                                dateFrom={
                                    props.reportResult
                                        ? props.reportResult.dateFrom
                                        : new Date()
                                }
                                dateTo={
                                    props.reportResult
                                        ? props.reportResult.dateTo
                                        : new Date()
                                }
                                supplier={props.supplier}
                                data={report}
                            />
                        </>
                    )
                })
            ) : (
                <div>Нет данных</div>
            )}
        </>
    )
}
