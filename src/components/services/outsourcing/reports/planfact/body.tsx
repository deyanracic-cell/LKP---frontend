/* eslint-disable */

import { IOutsourcingPlanFactReportProps } from "types"
import { PlanFactTemplate } from "./template"
import { Button, Space } from "antd"
import { ReactComponent as PrintIcon } from "icons/print.svg"
import { IOutsourcingPlanFactData } from "api/outsourcing/types"
import { Flex } from "antd/lib"
import { ButtonDashed } from "components/ui/buttonDashed/buttonDashed"

export const OutsourcingPlanFactReportBody: React.FC<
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

    return (
        <>
            {props.reportResult && props.reportResult?.rows?.length > 0 ? (
                <>
                    <Flex
                        style={{ padding: "20px 10px 10px 10px" }}
                        justify="center"
                    >
                        <ButtonDashed
                            onClick={() => {
                                props.printTemplate(
                                    <PlanFactTemplate
                                        {...templateProps}
                                        key={"pf_1"}
                                    />
                                )
                            }}
                            width={200}
                            text="Печатать"
                            // icon={<PrintIcon />}
                        />
                    </Flex>
                    <PlanFactTemplate {...templateProps} key={"pf_2"} />
                </>
            ) : (
                <p className="OutsourcingPlanFactReportBody__notInfo">
                    Нет данных
                </p>
            )}
        </>
    )
}
