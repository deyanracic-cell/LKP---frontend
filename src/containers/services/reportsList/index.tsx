import React from 'react'
import { useSelector } from 'react-redux'
import { IRootState } from 'redux/reducers/state'
import { ReportsListForm } from 'components/services/reportsList'

export const ReportsListContainer: React.FC = () => {
    const user = useSelector((state: IRootState) => state.user)
    return <>{user.currentSupplier?.value && <ReportsListForm user={user} />}</>
}
