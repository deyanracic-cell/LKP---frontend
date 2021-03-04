import ParametersForm from 'components/undersupply/menuParameters'
import { useDispatch, useSelector } from 'react-redux'
import { undersupplyActions } from 'redux/actions'
import React, { useState } from 'react'
import { IRootState } from 'redux/reducers/state'
import { Form } from 'antd'
import { ParametersContainerPropsType } from 'types'

function ParametersContainer(props: ParametersContainerPropsType) {
    const [form] = Form.useForm()
    const dispatch = useDispatch()
    const suppliers = useSelector((state: IRootState) => state.user.suppliers)
    const currentSupplier = useSelector(
        (state: IRootState) => state.undersupply.currentSupplier
    )
    const status = useSelector((state: IRootState) => state.undersupply.status)

    const [newSupplier, setNewSupplier] = useState({ id: '', value: '' })
    const [newStatus, setNewStatus] = useState({ id: '', value: '' })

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
    }

    const setDefaultParameters = () => {
        form.setFieldsValue({
            supplier: currentSupplier.id,
            status: status.id,
        })
    }

    return (
        <ParametersForm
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
            setDefaultParameters={setDefaultParameters}
        />
    )
}

export default ParametersContainer
