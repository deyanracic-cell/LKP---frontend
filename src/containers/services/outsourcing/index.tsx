import React, { useState } from "react"
import { IRootState } from "redux/reducers/state"
import { useSelector } from "react-redux"
import { outsourcingActions } from "redux/actions"
// import { Spin } from "antd"
import { useAppDispatch } from "redux/store"
import { ModalParamsShopsContainer } from "containers/main/modalParamsShop"
import { IPeriodString } from "types"
import { TAB_KEYS_OUTSORSING } from "const/constants"
import { TabsOutsourcingContainer } from "./body"
import { PageHeaderOutsourcingContainer } from "./header"

export const OutsourcingContainer: React.FC = () => {
    const dispatch = useAppDispatch()
    const [parametersVisible, setParametersVisible] = useState(false)
    // const stateOutsourcingLoading = useSelector((state: IRootState) => {
    //     return state.outsourcing.loading
    // })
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
    const [citiesParamsValue, setCitiesParamsValue] = useState(false)
    const [activeTab, setActiveTab] = useState(TAB_KEYS_OUTSORSING.APPLICATIONS)

    const refreshTbls = () => {
        dispatch(outsourcingActions.setReloadAllTables(true))
    }

    const applyParameters = (period: IPeriodString) => {
        dispatch(outsourcingActions.setPeriod(period))
        dispatch(outsourcingActions.setReloadAllTables(true))
    }

    return (
        <div id="div-common" className="div-table">
            <div>
                {/* <Spin size="large" spinning={stateOutsourcingLoading}> */}
                <PageHeaderOutsourcingContainer
                    setParametersVisible={setParametersVisible}
                    refreshTbls={refreshTbls}
                    activeTab={activeTab}
                    setActiveTab={setActiveTab}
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
                <TabsOutsourcingContainer
                    setActiveTab={setActiveTab}
                    activeTab={activeTab}
                />
                {/* </Spin> */}
            </div>
        </div>
    )
}
