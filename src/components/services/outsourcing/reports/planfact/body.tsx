import { FC } from "react"
import { Flex } from "antd/lib"
import { ButtonDashed } from "components/ui/buttonDashed/buttonDashed"
import { IOutsourcingPlanFactReportProps } from "types"
import { IOutsourcingPlanFactData } from "api/outsourcing/types"
import { PlanFactTemplate } from "./template"
// import { downloadExcel } from "./exportToExcel"

export const OutsourcingPlanFactReportBody: FC<
    IOutsourcingPlanFactReportProps
> = (props: IOutsourcingPlanFactReportProps) => {
    const templateProps = {
        dateFrom:
            props.reportResult && props.reportResult.reportHeader
                ? new Date(props.reportResult.reportHeader.dateFrom)
                : new Date(),

        dateTo:
            props.reportResult && props.reportResult.reportHeader
                ? new Date(props.reportResult.reportHeader.dateTo)
                : new Date(),

        supplier: props.supplier,
        data: props.reportResult as IOutsourcingPlanFactData,
    }

    // const handleDownload = () => {
    //     downloadExcel(templateProps)
    // }

    return (
        <>
            {props.reportResult && props.reportResult?.rows?.length > 0 ? (
                <>
                    <Flex
                        style={{ padding: "20px 10px 10px 10px" }}
                        justify="center"
                        gap={8}
                    >
                        {/* <ButtonDashed */}
                        {/*    onClick={handleDownload} */}
                        {/*    width={200} */}
                        {/*    text="Скачать отчет" */}
                        {/* /> */}
                        <ButtonDashed
                            onClick={() => {
                                props.printTemplate(
                                    <PlanFactTemplate
                                        {...templateProps}
                                        key="pf_1"
                                    />
                                )
                            }}
                            width={200}
                            text="Печатать"
                        />
                    </Flex>
                    <PlanFactTemplate {...templateProps} key="pf_2" />
                </>
            ) : (
                <p className="OutsourcingPlanFactReportBody__notInfo">
                    Нет данных
                </p>
            )}
        </>
    )
}
