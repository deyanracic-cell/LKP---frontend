import React, { useState, useEffect, Fragment } from 'react'
import PageHeaderScheduleDeliveryContainer from './header'
import { IRootState } from 'redux/reducers/state'
import './styles.css'
import { useDispatch, useSelector } from 'react-redux'
import ParamsScheduleDeliveryContainer from './params'
import { scheduleDeliveryActions, userActions } from 'redux/actions'
import { TabsScheduleDeliveryContainer } from './body'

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

    const refreshTbls = () => {
        // refreshTableScheduleCommon()
        // refreshTableScheduleConditions()
        dispatch(userActions.setCurrentSupplier(currentSupplier))
    }

    useEffect(() => {
        dispatch(
            scheduleDeliveryActions.getFilterShops(({formats: formatsParamsValue, cities: citiesParamsValue}))
        )
    }, [formatsParamsValue, citiesParamsValue, dispatch])

    return (      
        <Fragment>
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
        </Fragment>
    )
}

