import React, { Fragment } from 'react'
import { useSelector } from 'react-redux'
import { IRootState } from 'redux/reducers/state'
import ReportsListForm from 'components/services/reportsList'

function ReportsListContainer() {
    const user = useSelector(
        (state: IRootState) => state.user
    )
    return <Fragment>{user.currentSupplier.value && <ReportsListForm user={user}/>}</Fragment>
}

export default ReportsListContainer
