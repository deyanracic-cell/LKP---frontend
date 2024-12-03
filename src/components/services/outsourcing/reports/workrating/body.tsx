import { IOutsourcingWorkRatingCompletedReportProps } from 'types'
import { WorkRatingCompletedTemplate } from './template'
import { Button, Space } from 'antd'
import { ReactComponent as PrintIcon } from 'icons/print.svg'

export const OutsourcingWorkRatingReportBody: React.FC<
    IOutsourcingWorkRatingCompletedReportProps
> = (props: IOutsourcingWorkRatingCompletedReportProps) => {
    let key = 0
    return (
        <>
            {props.reportResult && props.reportResult.rows.length !== 0 ? (
                props.reportResult.rows.map((report) => {
                    key++
                    const templateProps = {
                        key: key,
                        dateFrom: props.reportResult
                            ? props.reportResult.dateFrom
                            : new Date(),

                        dateTo: props.reportResult
                            ? props.reportResult.dateTo
                            : new Date(),

                        supplier: props.supplier,
                        data: report,
                    }

                    return (
                        <>
                            <Button
                                className="primary"
                                onClick={() => {
                                    props.printTemplate(
                                        <WorkRatingCompletedTemplate
                                            {...templateProps}
                                        />
                                    )
                                }}
                            >
                                <Space align="baseline">
                                    <PrintIcon /> Печатать
                                </Space>
                            </Button>
                            <WorkRatingCompletedTemplate {...templateProps} />
                        </>
                    )
                })
            ) : (
                <div>Нет данных</div>
            )}
        </>
    )
}
