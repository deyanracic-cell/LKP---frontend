import { useState, useEffect, useCallback } from 'react'
import {ParamsScheduleDeliveryForm} from 'components/services/scheduleDelivery/params'
import { useDispatch } from 'react-redux'
import {
    IParamsScheduleDeliveryContainerProps,
    IPeriodSchedule,
    IAvailableShops
} from 'types'
import { scheduleDeliveryActions } from 'redux/actions'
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
        const shops = props.stateSchedule.filterShops.map((param) => (param.id))
        form.setFieldsValue({
            shops: shops
        })
        setCheckShopsValue(shops)
        if (needReload){
            applyParameters()
            setNeedReload(false)
        }
    }, [form, needReload, props.stateSchedule.filterShops])

    useEffect(() => {
        setNewStartDate(props.period.startDate)
        setNewEndDate(props.period.endDate)
    }, [props.period])

    const applyParameters = useCallback(() => {
        const tableContent: IAvailableShops[] =[]
        props.stateSchedule.filterShops.forEach((element: IAvailableShops) => {
            if (newChkShops.includes(element.id))
                tableContent.push(element)
        })     
        if (tableContent.length === 0) {
            openNotification('error', 'Ошибка', 'Не выбраны магазины!')
            return
        }   
        dispatch(
            scheduleDeliveryActions.loadCheckShops(tableContent)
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
            formats: props.stateSchedule.availableFormats.map((param) => (param.id)),
            cities: props.stateSchedule.availableCities.map((param) => (param.id)),
            shops: props.stateSchedule.availableShops.map((param) => (param.id))
        })
        setCheckShopsValue(props.stateSchedule.availableShops.map((param) => (param.id)))
        dispatch(
            scheduleDeliveryActions.loadFilterShops(props.stateSchedule.availableShops)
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
