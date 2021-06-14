import { connect } from 'react-redux'
import { IRootState } from 'redux/reducers/state'
import { IRouter, IRouterProps } from 'types/route'
import { unauthorizedZone, authorizedZone } from 'routers/services/routers'
import 'antd/dist/antd.css'
import { Router } from 'routers/router'

function ServicesRouter(props: IRouter) {
    const routerProps: IRouterProps = {
        ...props,
        unauthorizedZone: unauthorizedZone(),
        authorizedZone: authorizedZone(props.roles),
    }

    return (
        <div style={{ marginLeft: '5px' }}>
            <Router {...routerProps} />
        </div>
    )
}

const mapStateToProps = (state: IRootState): IRouter => ({
    accessToken: state.auth.access_token,
    appInitialized: state.app.Initialized,
    roles: state.user.roles,
})

export default connect(mapStateToProps)(ServicesRouter)
