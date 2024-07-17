import { authorizedServices } from 'base/router'
import { useSelector } from 'react-redux'
import { IRootState } from 'redux/reducers/state'

interface Props {
    service: string
    // component: React.LazyExoticComponent<() => JSX.Element>
    component: any
}

export const ContainerHasAccess: React.FC<Props> = (props) => {
    const user = useSelector((state: IRootState) => state.user)
    let authServices = authorizedServices(user.roles)
    const NewComponent = props.component
    return <>{authServices.has(props.service) && <NewComponent />}</>
}
