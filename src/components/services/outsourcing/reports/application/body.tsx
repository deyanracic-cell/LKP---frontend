import { FC } from "react"
import { ButtonDashed } from "components/ui/buttonDashed/buttonDashed"
import { Flex } from "antd/lib"
import { useSelector } from "react-redux"
import { IRootState } from "redux/reducers/state"
import { printPage } from "modules/print/utils"
import { IApplicationsData } from "./index"
import ApplicationReportTemplate from "./template"
import "./styles.css"

interface IOutsourcingApplicationReportBodyProps {
    data: IApplicationsData
}

const OutsourcingApplicationReportBody: FC<
    IOutsourcingApplicationReportBodyProps
> = ({ data }) => {
    const currentSupplier = useSelector((state: IRootState) => {
        return state.user.currentSupplier
    })
    const stateOutsourcing = useSelector(
        (state: IRootState) => state.outsourcing
    )
    const stateCommon = useSelector((state: IRootState) => {
        return state.common
    })

    const printTemplate = (template: JSX.Element) => {
        printPage("Заявки", template)
    }

    return (
        <>
            {data?.tableData && data.tableData?.length > 0 ? (
                <>
                    <Flex
                        style={{ padding: "20px 10px 10px 10px" }}
                        justify="center"
                    >
                        <ButtonDashed
                            onClick={() => {
                                printTemplate(
                                    <ApplicationReportTemplate
                                        supplier={currentSupplier.value}
                                        data={data}
                                        stateOutsourcing={stateOutsourcing}
                                        stores={stateCommon.filterStores}
                                    />
                                )
                            }}
                            width={200}
                            text="Печатать"
                        />
                    </Flex>
                    <ApplicationReportTemplate
                        supplier={currentSupplier.value}
                        data={data}
                        stateOutsourcing={stateOutsourcing}
                        stores={stateCommon.filterStores}
                    />
                </>
            ) : (
                <p className="OutsourcingApplicationReportBody__notInfo">
                    Нет данных
                </p>
            )}
        </>
    )
}

export default OutsourcingApplicationReportBody
