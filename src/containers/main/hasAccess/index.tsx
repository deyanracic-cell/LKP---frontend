import { authorizedServices } from 'base/router'
import React, { Fragment } from 'react'
import { useSelector } from 'react-redux'
import { IRootState } from 'redux/reducers/state'

interface Props{
    service: string, 
    // component: React.LazyExoticComponent<() => JSX.Element>
    component: any
}

function ContainerHasAccess(props:Props) {
    const user = useSelector(
        (state: IRootState) => state.user
    )
    let authServices = authorizedServices(user.roles)
    const NewComponent = props.component
    return  <Fragment>
        {authServices.has(props.service)  && (
            <NewComponent/>
        )}
    </Fragment>
}

export default ContainerHasAccess
