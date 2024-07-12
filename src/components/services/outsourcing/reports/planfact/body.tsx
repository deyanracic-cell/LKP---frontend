import { IOutsourcingPlanFactReportProps } from 'types'
import { PlanFactTemplate } from './template'
import { Button, Space } from 'antd'
import { ReactComponent as PrintIcon } from 'icons/print.svg'
import { IOutsourcingPlanFactData } from 'api/outsourcing/types'

export const OutsourcingPlanFactReportBody: React.FC<
    IOutsourcingPlanFactReportProps
> = (props: IOutsourcingPlanFactReportProps) => {
    const templateProps = {
        key: 'outsourcing_pf_report',
        dateFrom: props.reportResult && props.reportResult.reportHeader
            ? props.reportResult.reportHeader.dateFrom
            : new Date(),

        dateTo: props.reportResult && props.reportResult.reportHeader
            ? props.reportResult.reportHeader.dateTo
            : new Date(),

        supplier: props.supplier,
        data: props.reportResult as IOutsourcingPlanFactData,
    }

    return (
        <>
            {props.reportResult ? (
                <>
                    <Button
                        className="primary"
                        onClick={() => {
                            props.printTemplate(
                                <PlanFactTemplate {...templateProps} />
                            )
                        }}
                    >
                        <Space align="baseline">
                            <PrintIcon /> Печатать
                        </Space>
                    </Button>
                    <PlanFactTemplate {...templateProps} />
                </>
            ) : (
                <div>Нет данных</div>
            )}
        </>
    )
}
