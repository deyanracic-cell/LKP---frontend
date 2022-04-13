import { useState, useEffect, useCallback } from 'react'
import {ParamsScheduleDeliveryForm} from 'components/services/scheduleDelivery/params'
import { useDispatch } from 'react-redux'
import {
    IParamsScheduleDeliveryContainerProps,
    IPeriodSchedule,
    IAvailableShops
} from 'types'
import { commonActions, scheduleDeliveryActions } from 'redux/actions'
import { openNotification } from 'modules/common'
import { Form } from 'antd'


export const ParamsScheduleDeliveryContainer: React.FC<IParamsScheduleDeliveryContainerProps> = (props) => {
    const dispatch = useDispatch()

    const [newStartDate, setNewStartDate] = useState(props.period.startDate)
    const [newEndDate, setNewEndDate] = useState(props.period.endDate)
    const [newChkShops, setCheckShopsValue] = useState([''])
    const [needReload, setNeedReload] = useState(false)

    const [form] = Form.useForm()

    useEffect(() => {
        const shops = props.stateCommon.filterShops.map((param) => (param.id))
        form.setFieldsValue({
            shops: shops
        })
        setCheckShopsValue(shops)
        if (needReload){
            applyParameters()
            setNeedReload(false)
        }
    }, [form, needReload, props.stateCommon.filterShops])

    useEffect(() => {
        setNewStartDate(props.period.startDate)
        setNewEndDate(props.period.endDate)
    }, [props.period])

    const applyParameters = useCallback(() => {
        const tableContent: IAvailableShops[] =[]
        props.stateCommon.filterShops.forEach((element: IAvailableShops) => {
            if (newChkShops.includes(element.id))
                tableContent.push(element)
        })     
        if (tableContent.length === 0) {
            openNotification('error', 'Ошибка', 'Не выбраны магазины!')
            return
        }   
        dispatch(
            commonActions.loadCheckShops(tableContent)
        )   
        dispatch(
            scheduleDeliveryActions.setPeriod({
                startDate: newStartDate,
                endDate: newEndDate,
            } as IPeriodSchedule)
        )
        props.setParametersVisible(false)   
    }, [dispatch, newChkShops, newEndDate, newStartDate, props])

    const datePickerOnChangeHandler = (date: any, dateString: string[]) => {
        if (date === null) {
            setNewStartDate(props.period.startDate)
            setNewEndDate(props.period.endDate)
        } else {
            setNewStartDate({ moment: date[0], dateString: dateString[0] })
            setNewEndDate({ moment: date[1], dateString: dateString[1] })
        }
    }

    const setDefaultParameters = () => {
        form.setFieldsValue({
            period: [
                props.period.startDate.moment,
                props.period.endDate.moment,
            ],
            formats: props.stateCommon.availableFormats.map((param) => (param.id)),
            cities: props.stateCommon.availableCities.map((param) => (param.id)),
            shops: props.stateCommon.availableShops.map((param) => (param.id))
        })
        setCheckShopsValue(props.stateCommon.availableShops.map((param) => (param.id)))
        dispatch(
            commonActions.loadFilterShops(props.stateCommon.availableShops)
        )  
        setNeedReload(true)
    }
    return (
        <ParamsScheduleDeliveryForm
            form={form}
            parametersVisible={props.parametersVisible}
            setParametersVisible={props.setParametersVisible}
            period={props.period}
            stateSchedule={props.stateSchedule}
            stateCommon={props.stateCommon}
            applyParameters={applyParameters}
            datePickerOnChangeHandler={datePickerOnChangeHandler}
            setDefaultParameters={setDefaultParameters}
            formatsParamsValue={props.formatsParamsValue}
            setFormatsParamsValue={props.setFormatsParamsValue}
            citiesParamsValue={props.citiesParamsValue}
            setCitiesParamsValue={props.setCitiesParamsValue}
            setCheckShopsValue={setCheckShopsValue}
        />
    )
}

export default ParamsScheduleDeliveryContainer
