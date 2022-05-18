import React, { useState, useEffect } from 'react'
import PageHeaderScheduleDeliveryContainer from 'containers/services/scheduleDelivery/header'
import { IRootState } from 'redux/reducers/state'
import './styles.css'
import { useDispatch, useSelector } from 'react-redux'
import ParamsScheduleDeliveryContainer from 'containers/services/scheduleDelivery/params'
import { commonActions, scheduleDeliveryActions, userActions } from 'redux/actions'
import { TabsScheduleDeliveryContainer } from 'containers/services/scheduleDelivery/body'
import { Spin } from 'antd'
import { SettingsScheduleDeliveryContainer } from './settings'

export const ScheduleDeliveryContainer: React.FC = () => {
    const dispatch = useDispatch()
    const currentSupplier = useSelector(
        (state: IRootState) => state.user.currentSupplier
    )
    const user = useSelector((state: IRootState) => state.user)
    const [parametersVisible, setParametersVisible] = useState(false)
    const [settingsVisible, setSettingsVisible] = useState(false)
    const period = useSelector((state: IRootState) => state.schedule.period)
    const stateSchedule = useSelector((state: IRootState) => state.schedule)
    const stateCommon = useSelector((state: IRootState) => state.common)

    const [formatsParamsValue, setFormatsParamsValue] = useState(false)
    const [citiesParamsValue, setCitiesParamsValue] = useState(false)
    const [activeTab, setActiveTab] = useState('schedule')

    const refreshTbls = () => {
        dispatch(scheduleDeliveryActions.setReloadAllTables(true))
    }

    useEffect(() => {
        dispatch(
            commonActions.getFilterStores({
                formats: formatsParamsValue,
                cities: citiesParamsValue,
            })
        )
    }, [formatsParamsValue, citiesParamsValue, dispatch])

    
    const [title, setTitle] = useState('')
    const [needSetDefaultParams, setNeedSetDefaultParams] = useState(false)
    const [visibleModalChg, setVisibleModalChg] = useState(false)
    const [commonModalMode, setCommonModalMode] = useState(false)


    const openCommon = () => {
        setNeedSetDefaultParams(true)
        setCommonModalMode(true)
        setVisibleModalChg(true)
        setTitle('Добавить общий график поставки')
    }

    const openNotCommon = () => {
        setNeedSetDefaultParams(true)
        setCommonModalMode(false)
        setVisibleModalChg(true)
        setTitle('Добавить график поставки на индивидуальных условиях')
    }

    const handleClickAddConditions = (event: any) => {
        switch (event.key) {
            case 'notCommon':
                openNotCommon()
                break
            case 'common':
                openCommon()
                break
            default:
                break
        }
    }
    

    return (
        <div id="div-common" className="div-table">
            <Spin size="large" spinning={stateSchedule.loading}>
                <PageHeaderScheduleDeliveryContainer
                    setParametersVisible={setParametersVisible}
                    setSettingsVisible={setSettingsVisible}
                    refreshTbls={refreshTbls}
                    currentSupplier={currentSupplier}
                    period={period}
                    user={user}
                    stateSchedule={stateSchedule}
                    stateCommon={stateCommon}
                    activeTab={activeTab}
                    handleClickAddConditions={handleClickAddConditions}
                />
                <ParamsScheduleDeliveryContainer
                    parametersVisible={parametersVisible}
                    setParametersVisible={setParametersVisible}
                    formatsParamsValue={formatsParamsValue}
                    setFormatsParamsValue={setFormatsParamsValue}
                    citiesParamsValue={citiesParamsValue}
                    setCitiesParamsValue={setCitiesParamsValue}
                    period={period}
                    stateSchedule={stateSchedule}
                    stateCommon={stateCommon}
                />
                <SettingsScheduleDeliveryContainer
                    settingsVisible={settingsVisible}
                    setSettingsVisible={setSettingsVisible}
                />
                <TabsScheduleDeliveryContainer
                    period={period}
                    currentSupplier={currentSupplier}
                    user={user}
                    stateSchedule={stateSchedule}
                    setActiveTab={setActiveTab}
                    activeTab={activeTab}
                    title={title}
                    setTitle={setTitle}
                    needSetDefaultParams={needSetDefaultParams}
                    setNeedSetDefaultParams={setNeedSetDefaultParams}
                    visibleModalChg={visibleModalChg}
                    setVisibleModalChg={setVisibleModalChg}
                    commonModalMode={commonModalMode}
                    setCommonModalMode={setCommonModalMode}

                />
            </Spin>
        </div>
    )
}