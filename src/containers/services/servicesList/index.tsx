import React, { Fragment } from 'react'
import { useSelector } from 'react-redux'
import { IRootState } from 'redux/reducers/state'

import ServicesList from 'components/services/servicesList'

function ServicesListContainer() {
    const currentSupplier = useSelector(
        (state: IRootState) => state.user.current_supplier
    )
    return <Fragment>{currentSupplier.value && <ServicesList />}</Fragment>
}

export default ServicesListContainer
