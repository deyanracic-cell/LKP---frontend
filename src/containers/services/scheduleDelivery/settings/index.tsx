import { useState, useEffect, useCallback } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
    ISettingsScheduleDeliveryContainerProps,
    IScheduleSettingsData,
    IScheduleDeliverySettingsEditApi,
} from 'types'
import { checkFetchResponse, openNotification } from 'modules/common'
import { Form } from 'antd'
import { SettingsScheduleDeliveryForm } from 'components/services/scheduleDelivery/settings'
import { useFetch } from 'hooks'
import { SCHEDULE_DELIVERY_SETTINGS, SCHEDULE_DELIVERY_SETTINGS_EDIT } from 'modules/endpoints'
import { IRootState } from 'redux/reducers/state'
import { scheduleDeliveryActions } from 'redux/actions'

export const SettingsScheduleDeliveryContainer: React.FC<
ISettingsScheduleDeliveryContainerProps
> = (props: ISettingsScheduleDeliveryContainerProps) => {
    const dispatch = useDispatch()
    const user = useSelector(
        (state: IRootState) => state.user
    )    

    function settingsDataDefault() {
        return {
            crashByRegion: false,
            crashByCity: true
        } as IScheduleSettingsData
    }
    const [settingsData, setSettingsData] = useState(settingsDataDefault)
    const [loading, setLoading] = useState(false)
    const [disabledRegion, setDisabledRegion] = useState(false)
    const [disabledCity, setDisabledCity] = useState(false)

    const {
        response: settingsResponse,
        performFetch: settingsPerformFetch,
    } = useFetch(SCHEDULE_DELIVERY_SETTINGS)

    const {
        response: settingsEditResponse,
        performFetch: settingsEditPerformFetch,
    } = useFetch(SCHEDULE_DELIVERY_SETTINGS_EDIT)

    useEffect(() => {
        const checkResult = checkFetchResponse(settingsResponse)
        if (checkResult.loading) return
        if (checkResult.error) {
            setLoading(false)
            openNotification('error', 'Ошибка', checkResult.message)
            return
        }
        if (checkResult.data === undefined) return
        if (checkResult.data){
            const data = checkResult.data as IScheduleSettingsData
            setSettingsData(data)
            setDisabledRegion(data.crashByCity)
            setDisabledCity(data.crashByRegion)
        }
        setLoading(false)
    }, [settingsResponse])


    const [form] = Form.useForm()

    useEffect(() => {
        getSettings()
    }, [])

    const getSettings = useCallback(() => {
        setLoading(true)
        settingsPerformFetch({
            parameters: {login: user.login},
        })
    }, [settingsPerformFetch, user.login])

    const applyParameters = useCallback(() => {
        setLoading(true)
        const formValues = form.getFieldsValue([
            'crashByRegion',
            'crashByCity',
        ])       

        const requestData: IScheduleDeliverySettingsEditApi = {
            login: user.login,
            crashByRegion: formValues.crashByRegion ? formValues.crashByRegion  : false,
            crashByCity: formValues.crashByCity ? formValues.crashByCity  : false
        }

        settingsEditPerformFetch({
            data: requestData,
        })

        props.setSettingsVisible(false)
    }, [form, props, settingsEditPerformFetch, user.login])

    useEffect(() => {
        const checkResult = checkFetchResponse(settingsEditResponse)
        if (checkResult.loading) return
        if (checkResult.error) {
            setLoading(false)
            openNotification('error', 'Ошибка', checkResult.message)
            return
        }
        if (checkResult.data === undefined) return
        props.setSettingsVisible(false)
        setLoading(false)
        getSettings()
        dispatch(scheduleDeliveryActions.setReloadConditions(true))
    }, [settingsEditResponse])
    

    const setDefaultParameters = useCallback(() => {
        form.setFieldsValue({
            crashByRegion: settingsData.crashByRegion,
            crashByCity: settingsData.crashByCity,
        })
        setDisabledRegion(settingsData.crashByCity)
        setDisabledCity(settingsData.crashByRegion)
    },[form, settingsData.crashByCity, settingsData.crashByRegion])
    

    const onChangeSwitch = useCallback((checked: boolean, name: string) => {
        if (name  === 'crashByCity'){
            setDisabledRegion(checked)
        }
        else{
            setDisabledCity(checked)
        }
    },[])


    return (
        <SettingsScheduleDeliveryForm
            form={form}
            settingsVisible={props.settingsVisible}
            setSettingsVisible={props.setSettingsVisible}
            settingsData={settingsData}
            loading={loading}
            applyParameters={applyParameters}
            setDefaultParameters={setDefaultParameters}
            onChangeSwitch={onChangeSwitch}
            disabledRegion={disabledRegion}
            disabledCity={disabledCity}
        />
    )
}

