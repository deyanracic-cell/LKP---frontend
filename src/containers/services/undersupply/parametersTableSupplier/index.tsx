import React, { useState } from 'react'
import ParametersTableSupplierForm from 'components/services/undersupply/parametersTableSupplier'
import { useDispatch } from 'react-redux'
import {
    DateType,
    ParametersTableSupplierContainerPropsType,
    StatusType,
} from 'types'
import { emptyDate } from 'modules/undersupply'
import { undersupplyActions } from 'redux/actions'
import { Form } from 'antd'

function ParametersTableSupplierContainer(
    props: ParametersTableSupplierContainerPropsType
) {
    const dispatch = useDispatch()

    const [newStatus, setNewStatus] = useState({
        id: '',
        value: '',
    } as StatusType)
    const [newStartDate, setNewStartDate] = useState(emptyDate as DateType)
    const [newEndDate, setNewEndDate] = useState(emptyDate as DateType)

    const [form] = Form.useForm()

    const statusList = [
        { id: 'arrivalExpected', value: 'Ожидается приход' },
        { id: 'undersupply', value: 'Недопоставка' },
        { id: 'investigation', value: 'Выяснение причины' },
    ]

    const applyParameters = () => {
        if (newStatus.id !== '' && newStatus.id !== props.status.id) {
            dispatch(undersupplyActions.changeStatus(newStatus))
        }
        if (
            newStartDate.moment !== props.period.startDate.moment ||
            newEndDate.moment !== props.period.endDate.moment
        ) {
            dispatch(
                undersupplyActions.changePeriod({
                    startDate: newStartDate,
                    endDate: newEndDate,
                })
            )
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
            status: props.status.id,
            period: [
                props.period.startDate.moment,
                props.period.endDate.moment,
            ],
        })
    }

    return (
        <ParametersTableSupplierForm
            form={form}
            parametersVisible={props.parametersVisible}
            setParametersVisible={props.setParametersVisible}
            statusList={statusList}
            status={props.status}
            setNewStatus={setNewStatus}
            period={props.period}
            applyParameters={applyParameters}
            datePickerOnChangeHandler={datePickerOnChangeHandler}
            setDefaultParameters={setDefaultParameters}
        />
    )
}

export default ParametersTableSupplierContainer
