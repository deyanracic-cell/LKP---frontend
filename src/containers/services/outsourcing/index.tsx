import React, { useState } from "react"
import { IRootState } from "redux/reducers/state"
import { useSelector } from "react-redux"
import { outsourcingActions } from "redux/actions"
import { useAppDispatch } from "redux/store"
import { ModalParamsShopsContainer } from "containers/main/modalParamsShop"
import { IPeriodString } from "types"
import { TAB_KEYS_OUTSORSING } from "const/constants"
import { PageHeaderOutsourcingContainer } from "./header"
import { OutsourcingApplicationLegendComponent } from "../../../components/services/outsourcing/body/applications/legend/legend"
import OutsourcingApplicationsCompletingContainer from "./body/completingApplication"
import { OutsourcingApplicationsContainer } from "./body/applications"
import { OutsourcingEmployeesContainer } from "./body/employees"
import { OutsourcingEmployeeAddContainer } from "./body/employees/add"

export const OutsourcingContainer: React.FC = () => {
    const dispatch = useAppDispatch()
    const [parametersVisible, setParametersVisible] = useState(false)
    const stateOutsourcingPeriod = useSelector((state: IRootState) => {
        return state.outsourcing.period
    })
    const stateCommon = useSelector((state: IRootState) => {
        return state.common
    })

    const [formatsParamsValue, setFormatsParamsValue] = useState(
        stateCommon.availableFormats.map((param) => {
            return param.id
        })
    )
    const [citiesParamsValue, setCitiesParamsValue] = useState<string[]>([])
    const [activeTab, setActiveTab] = useState(TAB_KEYS_OUTSORSING.APPLICATIONS)

    const applyParameters = (period: IPeriodString) => {
        dispatch(outsourcingActions.setPeriod(period))
        dispatch(outsourcingActions.setReloadAllTables(true))
    }

    return (
        <div id="div-common" className="div-table">
            <div>
                <PageHeaderOutsourcingContainer
                    activeTab={activeTab}
                    setActiveTab={setActiveTab}
                    setParametersVisible={setParametersVisible}
                />
                <ModalParamsShopsContainer
                    parametersVisible={parametersVisible}
                    setParametersVisible={setParametersVisible}
                    formatsParamsValue={formatsParamsValue}
                    setFormatsParamsValue={setFormatsParamsValue}
                    citiesParamsValue={citiesParamsValue}
                    setCitiesParamsValue={setCitiesParamsValue}
                    period={stateOutsourcingPeriod}
                    applyParameters={applyParameters}
                    periodVisible
                />
                {activeTab === TAB_KEYS_OUTSORSING.APPLICATIONS && (
                    <>
                        <OutsourcingApplicationLegendComponent
                            redText="новая"
                            greenText="отработанная"
                            yellowText="измененная"
                        />
                        <OutsourcingApplicationsCompletingContainer
                            applyParameters={applyParameters}
                        />
                        <OutsourcingApplicationsContainer />
                    </>
                )}
                {activeTab === TAB_KEYS_OUTSORSING.EMPLOYEES && (
                    <>
                        <OutsourcingEmployeesContainer />
                        <OutsourcingEmployeeAddContainer />
                    </>
                )}
                {/* TODO: В 1с не готовы методы */}
                {/* {activeTab === TAB_KEYS_OUTSORSING.PRETENSIONS && ( */}
                {/*    <> */}
                {/*        <OutsourcingPretensionsContainer /> */}
                {/*        <OutsourcingPretensionsAddContainer /> */}
                {/*    </> */}
                {/* )} */}
            </div>
        </div>
    )
}
