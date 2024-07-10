import { IOutsourcingPlanFactReportProps } from 'types'
import { PlanFactTemplate } from './template'
import { Button, Space } from 'antd'
import { ReactComponent as PrintIcon } from 'icons/print.svg'

export const OutsourcingPlanFactReportBody: React.FC<
    IOutsourcingPlanFactReportProps
> = (props: IOutsourcingPlanFactReportProps) => {
    let key = 0

    return (
        <>
            {props.reportResult && props.reportResult.reports.length !== 0 ? (
                props.reportResult.reports.map((report) => {
                    key++
                    const template = <PlanFactTemplate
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
                            <template />
                        </>
                    )
                })
            ) : (
                <div>Нет данных</div>
            )}
        </>
    )
}
