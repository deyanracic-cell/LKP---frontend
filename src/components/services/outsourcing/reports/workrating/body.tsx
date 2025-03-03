import { IOutsourcingWorkRatingCompletedReportProps } from "types"
import { ButtonDashed } from "components/ui/buttonDashed/buttonDashed"
import { Flex } from "antd/lib"
import { WorkRatingCompletedTemplateAntd } from "./temlateAnd"

export const OutsourcingWorkRatingReportBody: React.FC<
    IOutsourcingWorkRatingCompletedReportProps
> = (props: IOutsourcingWorkRatingCompletedReportProps) => {
    return (
        // eslint-disable-next-line react/jsx-no-useless-fragment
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
