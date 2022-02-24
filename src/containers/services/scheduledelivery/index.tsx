import React, { useState, useEffect} from 'react'
import PageHeaderScheduleDeliveryContainer from './header'
import { IRootState } from 'redux/reducers/state'
import './styles.css'
import { useDispatch, useSelector } from 'react-redux'
import ParamsScheduleDeliveryContainer from './params'
import { scheduleDeliveryActions, userActions } from 'redux/actions'
import { TabsScheduleDeliveryContainer } from './body'
import { Spin } from 'antd'

export const ScheduleDeliveryContainer: React.FC = () => {
    const dispatch = useDispatch()   
    const currentSupplier = useSelector(
        (state: IRootState) => state.user.currentSupplier
    )
    const user = useSelector(
        (state: IRootState) => state.user
    )
    const [parametersVisible, setParametersVisible] = useState(false)
    const period = useSelector(
        (state: IRootState) => state.schedule.period
        )
    const stateSchedule = useSelector(
        (state: IRootState) => state.schedule
        )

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
            scheduleDeliveryActions.getFilterShops(({formats: formatsParamsValue, cities: citiesParamsValue}))
        )
    }, [formatsParamsValue, citiesParamsValue, dispatch])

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
    )
}

