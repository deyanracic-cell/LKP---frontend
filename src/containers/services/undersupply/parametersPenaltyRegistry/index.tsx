import React, { useState } from 'react'
import { ParametersPenaltyRegistryContainerPropsType } from 'types'
import { Form } from 'antd'
import ParametersPenaltyRegistryForm from 'components/services/undersupply/parametersPenaltyRegistry'

function ParametersPenaltyRegistryContainer(
    props: ParametersPenaltyRegistryContainerPropsType
) {
    const [form] = Form.useForm()
    const [newPeriod, setNewPeriod] = useState(props.period)

    const applyParameters = () => {
        if (newPeriod !== props.period) {
            props.setPeriod(newPeriod)
        }
    }

    const datePickerOnChangeHandler = (date: any, dateString: string[]) => {
        if (date === null) {
            setNewPeriod(props.period)
        } else {
            setNewPeriod({
                startDate: { dateString: dateString[0], moment: date[0] },
                endDate: { dateString: dateString[1], moment: date[1] },
            })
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
