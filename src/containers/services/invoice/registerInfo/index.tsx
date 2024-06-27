import React from 'react'
import { useSelector } from 'react-redux'
import { IRootState } from 'redux/reducers/state'
import { RegisterInfoForm } from 'components/services/invoice/registerInfo'

export const RegisterInfoContainer: React.FC = () => {
    const user = useSelector((state: IRootState) => state.user)
    return <>{user.currentSupplier.value && <RegisterInfoForm user={user} />}</>
}
