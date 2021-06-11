import React, { Fragment } from 'react'
import { useSelector } from 'react-redux'
import { IRootState } from 'redux/reducers/state'

import ServicesListForm from 'components/services/undersupply/servicesList'

function ServicesListContainer() {
    const currentSupplier = useSelector(
        (state: IRootState) => state.user.current_supplier
    )
    return <Fragment>{currentSupplier.value && <ServicesListForm />}</Fragment>
}

export default ServicesListContainer
