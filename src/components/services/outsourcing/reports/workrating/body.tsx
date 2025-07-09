import { FC } from "react"
import { Flex } from "antd/lib"
import { IOutsourcingWorkRatingCompletedReportProps } from "types"
import { ButtonDashed } from "components/ui/buttonDashed/buttonDashed"
import { WorkRatingCompletedTemplateAntd } from "./temlateAnd"
// import { downloadExcel } from "./exportToExcel"

export const OutsourcingWorkRatingReportBody: FC<
    IOutsourcingWorkRatingCompletedReportProps
> = (props) => {
    // const handleDownload = () => {
    //     downloadExcel({ ...props.reportResult, supplier: props.supplier })
    // }

    return (
        <>
            {props.reportResult && props.reportResult.rows.length !== 0 ? (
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
