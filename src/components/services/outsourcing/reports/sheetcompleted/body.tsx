import { FC, Fragment } from "react"
import { Flex } from "antd/lib"
import {
    IOutsourcingSheetCompletedReportProps,
    IOutsourcingSheetCompletedTemplProps,
} from "types"
import { ButtonDashed } from "components/ui/buttonDashed/buttonDashed"
import { SheetCompletedTemplate } from "./template"
import { downloadExcel } from "./exportToExcel"

export const OutsourcingSheetCompletedReportBody: FC<
    IOutsourcingSheetCompletedReportProps
> = (props) => {
    let key = 0

    const handleDownload = (
        templateProps: IOutsourcingSheetCompletedTemplProps
    ) => {
        downloadExcel(templateProps)
    }

    return (
        <>
            {props.reportResult && props.reportResult.reports.length !== 0 ? (
                props.reportResult.reports.map((report) => {
                    key++
                    const templateProps = {
                        key,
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
                        <Fragment key={`sheet-completed-body-${key}`}>
                            <Flex
                                style={{ padding: "20px 10px 10px 10px" }}
                                justify="center"
                                gap={8}
                            >
                                <ButtonDashed
                                    onClick={() =>
                                        handleDownload(templateProps)
                                    }
                                    width={200}
                                    text="Скачать отчет"
                                />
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
                                />
                            </Flex>
                            <SheetCompletedTemplate {...templateProps} />
                        </Fragment>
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
