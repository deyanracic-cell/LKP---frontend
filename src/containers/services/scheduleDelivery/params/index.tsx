import { useState, useEffect, useCallback } from 'react'
import { ParamsScheduleDeliveryForm } from 'components/services/scheduleDelivery/params'
import { useDispatch } from 'react-redux'
import {
    IParamsScheduleDeliveryContainerProps,
    IPeriodSchedule,
    IAvailableStores,
} from 'types'
import { commonActions, scheduleDeliveryActions } from 'redux/actions'
import { openNotification } from 'modules/common'
import { Form } from 'antd'

export const ParamsScheduleDeliveryContainer: React.FC<
    IParamsScheduleDeliveryContainerProps
> = (props) => {
    const dispatch = useDispatch()

    const [newStartDate, setNewStartDate] = useState(props.period.startDate)
    const [newEndDate, setNewEndDate] = useState(props.period.endDate)
    const [newChkStores, setCheckStoresValue] = useState([''])
    const [needReload, setNeedReload] = useState(false)

    const [form] = Form.useForm()

    useEffect(() => {
        const stores = props.stateCommon.filterStores.map((param) => param.id)
        form.setFieldsValue({
            stores: stores,
        })
        setCheckStoresValue(stores)
        if (needReload) {
            applyParameters()
            setNeedReload(false)
        }
    }, [form, needReload, props.stateCommon.filterStores])

    useEffect(() => {
        setNewStartDate(props.period.startDate)
        setNewEndDate(props.period.endDate)
    }, [props.period])

    const applyParameters = useCallback(() => {
        const tableContent: IAvailableStores[] = []
        props.stateCommon.filterStores.forEach((element: IAvailableStores) => {
            if (newChkStores.includes(element.id)) tableContent.push(element)
        })
        if (tableContent.length === 0) {
            openNotification('error', 'Ошибка', 'Не выбраны магазины!')
            return
        }
        dispatch(commonActions.loadCheckStores(tableContent))
        dispatch(
            scheduleDeliveryActions.setPeriod({
                startDate: newStartDate,
                endDate: newEndDate,
            } as IPeriodSchedule)
        )
        props.setParametersVisible(false)
        dispatch(scheduleDeliveryActions.setReloadAllTables(true))
    }, [dispatch, newChkStores, newEndDate, newStartDate, props])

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
            formats: props.stateCommon.availableFormats.map(
                (param) => param.id
            ),
            cities: props.stateCommon.availableCities.map((param) => param.id),
            stores: props.stateCommon.availableStores.map((param) => param.id),
        })
        setCheckStoresValue(
            props.stateCommon.availableStores.map((param) => param.id)
        )
        dispatch(
            commonActions.loadFilterStores(props.stateCommon.availableStores)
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
            setCheckStoresValue={setCheckStoresValue}
        />
    )
}

export default ParamsScheduleDeliveryContainer
