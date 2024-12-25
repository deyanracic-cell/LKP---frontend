import React from 'react'
import { useSelector } from 'react-redux'
import { IRootState } from 'redux/reducers/state'
import { ServicesList } from 'components/services/servicesList'

export const ServicesListContainer: React.FC = () => {
    const user = useSelector((state: IRootState) => state.user)
    // return <>{user.currentSupplier?.value && <ServicesList user={user} />}</>
        return (
           <ServicesList user={user} />
        )

}
