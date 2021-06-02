import ParametersPenaltyRegistryForm from 'components/services/undersupply/menuPenaltyRegistryParameters'
import React, { useState } from 'react'
import { Form } from 'antd'
import { DateType, ParametersPenaltyRegistryContainerPropsType } from 'types'
import { emptyDate } from 'modules/undersupply'

function ParametersPenaltyRegistryContainer(
    props: ParametersPenaltyRegistryContainerPropsType
) {
    const [form] = Form.useForm()
    const [newStartDate, setNewStartDate] = useState(emptyDate as DateType)
    const [newEndDate, setNewEndDate] = useState(emptyDate as DateType)

    const applyParameters = () => {
        if (
            newStartDate.moment !== props.period.startDate.moment ||
            newEndDate.moment !== props.period.endDate.moment
        ) {
            props.setPeriod({ startDate: newStartDate, endDate: newEndDate })
        }
    }

    const datePickerOnChangeHandler = (date: any, dateString: string[]) => {
        if (date === null) {
            setNewStartDate(emptyDate)
            setNewEndDate(emptyDate)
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
        })
    }

    return (
        <ParametersPenaltyRegistryForm
            form={form}
            parametersVisible={props.parametersVisible}
            setParametersVisible={props.setParametersVisible}
            applyParameters={applyParameters}
            period={props.period}
            datePickerOnChangeHandler={datePickerOnChangeHandler}
            setDefaultParameters={setDefaultParameters}
        />
    )
}

export default ParametersPenaltyRegistryContainer
