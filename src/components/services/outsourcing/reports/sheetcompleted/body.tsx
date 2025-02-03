/* eslint-disable */

import { IOutsourcingSheetCompletedReportProps } from "types"
import { SheetCompletedTemplate } from "./template"
import { Button, Space } from "antd"
import { ReactComponent as PrintIcon } from "icons/print.svg"

export const OutsourcingSheetCompletedReportBody: React.FC<
    IOutsourcingSheetCompletedReportProps
> = (props: IOutsourcingSheetCompletedReportProps) => {
    let key = 0
    return (
        <>
            {props.reportResult && props.reportResult.reports.length !== 0 ? (
                props.reportResult.reports.map((report) => {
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
                                        <SheetCompletedTemplate
                                            {...templateProps}
                                        />
                                    )
                                }}
                            >
                                <Space align="baseline">
                                    <PrintIcon /> Печатать
                                </Space>
                            </Button>
                            <SheetCompletedTemplate {...templateProps} />
                        </>
                    )
                })
            ) : (
                <p className="OutsourcingSheetCompletedReportBody__notInfo">
                    Нет данных
                </p>
            )}
        </>
    )
}
