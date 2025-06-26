import { FC } from "react"
import { Flex } from "antd/lib"
import { IOutsourcingWorkRatingCompletedReportProps } from "types"
import { ButtonDashed } from "components/ui/buttonDashed/buttonDashed"
import { WorkRatingCompletedTemplateAntd } from "./temlateAnd"

export const OutsourcingWorkRatingReportBody: FC<
    IOutsourcingWorkRatingCompletedReportProps
> = (props) => {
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
                                    <WorkRatingCompletedTemplateAntd
                                        {...props.reportResult}
                                        supplier={props.supplier}
                                        isPrint
                                    />
                                )
                            }}
                            width={200}
                            text="Печатать"
                        />
                    </Flex>
                    <WorkRatingCompletedTemplateAntd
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
