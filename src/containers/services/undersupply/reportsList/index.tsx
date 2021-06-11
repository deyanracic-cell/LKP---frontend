import React, { Fragment } from 'react'
import { useSelector } from 'react-redux'
import { IRootState } from 'redux/reducers/state'
import ReportsListForm from 'components/services/undersupply/reportsList'

function ReportsListContainer() {
    const currentSupplier = useSelector(
        (state: IRootState) => state.user.current_supplier
    )
    return <Fragment>{currentSupplier.value && <ReportsListForm />}</Fragment>
}

export default ReportsListContainer
