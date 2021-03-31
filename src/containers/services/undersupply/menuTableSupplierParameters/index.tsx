import TableSupplierParametersForm from 'components/services/undersupply/menuTableSupplierParameters'
import { useDispatch, useSelector } from 'react-redux'
import { undersupplyActions } from 'redux/actions'
import React, { useState } from 'react'
import { IRootState } from 'redux/reducers/state'
import { Form } from 'antd'
import {
    CurrentSupplierType,
    DateType,
    ParametersTableSupplierContainerPropsType,
    StatusType,
} from 'types'
import { emptyDate } from 'modules/undersupply'

function TableSupplierParametersContainer(
    props: ParametersTableSupplierContainerPropsType
) {
    const [form] = Form.useForm()
    const dispatch = useDispatch()
    const suppliers = useSelector((state: IRootState) => state.user.suppliers)
    const currentSupplier = useSelector(
        (state: IRootState) => state.undersupply.currentSupplier
    )
    const status = useSelector((state: IRootState) => state.undersupply.status)
    const period = useSelector((state: IRootState) => state.undersupply.period)

    const [newSupplier, setNewSupplier] = useState({
        id: '',
        value: '',
    } as CurrentSupplierType)
    const [newStatus, setNewStatus] = useState({
        id: '',
        value: '',
    } as StatusType)
    const [newStartDate, setNewStartDate] = useState(emptyDate as DateType)
    const [newEndDate, setNewEndDate] = useState(emptyDate as DateType)

    const statusList = [
        { id: 'arrivalExpected', value: 'Ожидается приход' },
        { id: 'undersupply', value: 'Недопоставка' },
        { id: 'investigation', value: 'Выяснение причины' },
    ]

    const applyParameters = () => {
        if (newSupplier.id !== '' && newSupplier.id !== currentSupplier.id) {
            dispatch(undersupplyActions.changeCurrentSupplier(newSupplier))
        }
        if (newStatus.id !== '' && newStatus.id !== status.id) {
            dispatch(undersupplyActions.changeStatus(newStatus))
        }
        if (
            newStartDate.moment !== period.startDate.moment ||
            newEndDate.moment !== period.endDate.moment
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
            supplier: currentSupplier.id,
            status: status.id,
            period: [period.startDate.moment, period.endDate.moment],
        })
    }

    return (
        <TableSupplierParametersForm
            form={form}
            parametersVisible={props.parametersVisible}
            setParametersVisible={props.setParametersVisible}
            suppliers={suppliers}
            currentSupplier={currentSupplier}
            applyParameters={applyParameters}
            setNewSupplier={setNewSupplier}
            status={status}
            statusList={statusList}
            setNewStatus={setNewStatus}
            period={period}
            datePickerOnChangeHandler={datePickerOnChangeHandler}
            setDefaultParameters={setDefaultParameters}
        />
    )
}

export default TableSupplierParametersContainer
