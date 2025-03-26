/* eslint-disable */

import React, { useState } from "react"
import { ParametersTableSupplierForm } from "components/services/undersupply/parametersTableSupplier"
import {
    DateTypeUndersupply,
    ParametersTableSupplierContainerPropsType,
    StatusType,
} from "types"
import { emptyDate } from "modules/undersupply"
import { undersupplyActions } from "redux/actions"
import { Form } from "antd"
import { useAppDispatch } from "redux/store"
import { useSelector } from "react-redux"
import { IRootState } from "redux/reducers/state"

export const ParametersTableSupplierContainer: React.FC<
    ParametersTableSupplierContainerPropsType
> = (props) => {
    const dispatch = useAppDispatch()
    const [newStatus, setNewStatus] = useState({
        id: "",
        value: "",
    } as StatusType)
    const [newStartDate, setNewStartDate] = useState(
        emptyDate as DateTypeUndersupply
    )
    const [newEndDate, setNewEndDate] = useState(
        emptyDate as DateTypeUndersupply
    )

    const [form] = Form.useForm()

    const statusList = [
        { id: "arrivalExpected", value: "Ожидается приход" },
        { id: "undersupply", value: "Недопоставка" },
        { id: "investigation", value: "Выяснение причины" },
    ]

    const applyParameters = () => {
        if (newStatus.id !== "" && newStatus.id !== props.status.id) {
            dispatch(undersupplyActions.setStatus(newStatus))
        }
        if (
            newStartDate.dayjs !== props.period.startDate.dayjs ||
            newEndDate.dayjs !== props.period.endDate.dayjs
        ) {
            dispatch(
                undersupplyActions.setPeriod({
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
            setNewStartDate({ dayjs: date[0], dateString: dateString[0] })
            setNewEndDate({ dayjs: date[1], dateString: dateString[1] })
        }
    }

    const setDefaultParameters = () => {
        form.setFieldsValue({
            status: props.status.id,
            period: [props.period.startDate.dayjs, props.period.endDate.dayjs],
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
