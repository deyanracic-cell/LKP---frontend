import React, { useState, useEffect } from 'react'
import PageHeaderScheduleDeliveryContainer from 'containers/services/scheduledelivery/header'
import { IRootState } from 'redux/reducers/state'
import './styles.css'
import { useDispatch, useSelector } from 'react-redux'
import ParamsScheduleDeliveryContainer from 'containers/services/scheduledelivery/params'
import { scheduleDeliveryActions, userActions } from 'redux/actions'
import { TabsScheduleDeliveryContainer } from 'containers/services/scheduledelivery/body'
import { Spin } from 'antd'

export const ScheduleDeliveryContainer: React.FC = () => {
    const dispatch = useDispatch()
    const currentSupplier = useSelector(
        (state: IRootState) => state.user.currentSupplier
    )
    const user = useSelector((state: IRootState) => state.user)
    const [parametersVisible, setParametersVisible] = useState(false)
    const period = useSelector((state: IRootState) => state.schedule.period)
    const stateSchedule = useSelector((state: IRootState) => state.schedule)

    const [formatsParamsValue, setFormatsParamsValue] = useState(false)
    const [citiesParamsValue, setCitiesParamsValue] = useState(false)
    const [activeTab, setActiveTab] = useState('schedule')

    const refreshTbls = () => {
        // refreshTableScheduleCommon()
        // refreshTableScheduleConditions()
        dispatch(userActions.setCurrentSupplier(currentSupplier))
        // dispatch(scheduleDeliveryActions.loadCheckShops(stateSchedule.checkShops))
    }

    useEffect(() => {
        dispatch(
            scheduleDeliveryActions.getFilterShops({
                formats: formatsParamsValue,
                cities: citiesParamsValue,
            })
        )
    }, [formatsParamsValue, citiesParamsValue, dispatch])

<<<<<<< HEAD
    return (
        <div id="div-common" className="div-table">
            <PageHeaderScheduleDeliveryContainer
                setParametersVisible={setParametersVisible}
                refreshTbls={refreshTbls}
                currentSupplier={currentSupplier}
                period={period}
                user={user}
                stateSchedule={stateSchedule}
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
            />
            <TabsScheduleDeliveryContainer
                period={period}
                currentSupplier={currentSupplier}
                user={user}
                stateSchedule={stateSchedule}
            />
        </div>
=======
    return (      
                <div id="div-common" className="div-table">
                    <Spin size="large" spinning={stateSchedule.loading}>
                        <PageHeaderScheduleDeliveryContainer
                            setParametersVisible={setParametersVisible}
                            refreshTbls={refreshTbls}
                            currentSupplier={currentSupplier}
                            period={period}
                            user={user}
                            stateSchedule={stateSchedule}
                            activeTab={activeTab}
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
                        />
                        <TabsScheduleDeliveryContainer
                            period={period}
                            currentSupplier={currentSupplier}
                            user={user}
                            stateSchedule={stateSchedule}
                            setActiveTab={setActiveTab}
                            activeTab={activeTab}
                        />
                    </Spin>
                </div>
>>>>>>> c081eaff1e95955e86b5c1cff8fb204f49e576a4
    )
}
