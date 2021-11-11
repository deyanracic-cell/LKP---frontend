import { connect } from 'react-redux'
import { IRootState } from 'redux/reducers/state'
import {authorizedServicesIroute} from 'base/router' 
import { IRouter, IRouterProps } from 'types/route'
import { unauthorizedZone } from 'routers/services/routers'
import 'antd/dist/antd.css'
import { Router } from 'routers/router'

function ServicesRouter(props: IRouter) {
    const routerProps: IRouterProps = {
        ...props,
        unauthorizedZone: unauthorizedZone(),
        authorizedZone: authorizedServicesIroute(props.roles)
    }

    return <Router {...routerProps} />
}

const mapStateToProps = (state: IRootState): IRouter => ({
    accessToken: state.auth.accessToken,
    appInitialized: state.app.Initialized,
    roles: state.user.roles,
    needChkLegitimacy: state.user.needChkLegitimacy,

})

export default connect(mapStateToProps)(ServicesRouter)
