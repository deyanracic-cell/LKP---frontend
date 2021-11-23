import React, { useState } from 'react'
import ParamsScheduleDeliveryForm from 'components/services/scheduledelivery/params'
import { useDispatch } from 'react-redux'
import {
    DateType,
    ParamsScheduleDeliveryContainerPropsType,
    PeriodScheduleType,
} from 'types'
import { emptyDate } from 'modules/undersupply'
import { scheduleDeliveryActions } from 'redux/actions'
import { Form } from 'antd'

function ParamsScheduleDeliveryContainer(
    props: ParamsScheduleDeliveryContainerPropsType
) {
    const dispatch = useDispatch()

    const [newStartDate, setNewStartDate] = useState(emptyDate as DateType)
    const [newEndDate, setNewEndDate] = useState(emptyDate as DateType)

    const [form] = Form.useForm()

    const applyParameters = () => {
        if (
            newStartDate.moment !== props.period.startDate.moment ||
            newEndDate.moment !== props.period.endDate.moment
        ) {
            dispatch(
                scheduleDeliveryActions.setPeriod({
                    startDate: newStartDate,
                    endDate: newEndDate,
                } as PeriodScheduleType)
            )
        }
    }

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
            cities: props.stateSchedule.availableCities.map((param) => (param.id))
        })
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
        />
    )
}

export default ParamsScheduleDeliveryContainer
