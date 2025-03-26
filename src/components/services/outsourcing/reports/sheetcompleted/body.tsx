/* eslint-disable */

import { IOutsourcingSheetCompletedReportProps } from "types"
import { SheetCompletedTemplate } from "./template"
import { Flex } from "antd/lib"
import { ButtonDashed } from "components/ui/buttonDashed/buttonDashed"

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
                            <Flex
                                style={{ padding: "20px 10px 10px 10px" }}
                                justify="center"
                            >
                                <ButtonDashed
                                    onClick={() => {
                                        props.printTemplate(
                                            <SheetCompletedTemplate
                                                {...templateProps}
                                            />
                                        )
                                    }}
                                    width={200}
                                    text="Печатать"
                                    // icon={<PrintIcon />}
                                />
                            </Flex>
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
