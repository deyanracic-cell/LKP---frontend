import { IOutsourcingWorkRatingCompletedReportProps } from "types"
import { ButtonDashed } from "components/ui/buttonDashed/buttonDashed"
import { Flex } from "antd/lib"
import { WorkRatingCompletedTemplatePrint } from "./template"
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
                                    <WorkRatingCompletedTemplatePrint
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
