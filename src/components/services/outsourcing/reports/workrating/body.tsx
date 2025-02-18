/* eslint-disable */
import { IOutsourcingWorkRatingCompletedReportProps } from "types"
import { WorkRatingCompletedTemplate } from "./template"
import { ButtonDashed } from "components/ui/buttonDashed/buttonDashed"
import { Flex } from "antd/lib"

export const OutsourcingWorkRatingReportBody: React.FC<
    IOutsourcingWorkRatingCompletedReportProps
> = (props: IOutsourcingWorkRatingCompletedReportProps) => {
    return (
        <>
            {props.reportResult && props.reportResult.rows.length !== 0 ? (
                <>
                    <Flex
                        style={{ padding: "20px 10px 10px 10px" }}
                        justify="center"
                    >
                        <ButtonDashed
                            onClick={() => {
                                props.printTemplate(
                                    <WorkRatingCompletedTemplate
                                        {...props.reportResult}
                                        supplier={props.supplier}
                                    />
                                )
                            }}
                            width={200}
                            text="Печатать"
                            // icon={<PrintIcon />}
                        />
                    </Flex>
                    <WorkRatingCompletedTemplate
                        {...props.reportResult}
                        supplier={props.supplier}
                    />
                </>
            ) : (
                <p className="OutsourcingWorkRatingReportBody__notInfo">
                    Нет данных
                </p>
            )}
        </>
    )
}
