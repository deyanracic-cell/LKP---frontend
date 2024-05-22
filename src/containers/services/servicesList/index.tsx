import React, { Fragment } from 'react'
import { useSelector } from 'react-redux'
import { IRootState } from 'redux/reducers/state'

import ServicesList from 'components/services/servicesList'

export const ServicesListContainer: React.FC = () => {
    const user = useSelector(
        (state: IRootState) => state.user
    )
    return <Fragment>{user.currentSupplier?.value && <ServicesList user = {user} />}</Fragment>
}
