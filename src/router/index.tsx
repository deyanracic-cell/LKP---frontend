import React, {Suspense, Fragment, useEffect} from 'react'
import { connect } from 'react-redux'
import { Route, Switch } from 'react-router-dom'
import Fallback from 'components/common/fallback'
import { IRootState } from 'redux/reducers/state'
import { IMainRouterProps } from 'types/route'
import { unauthorizedZone, authorizedZone } from 'router/routers'
import 'antd/dist/antd.css'


function MainRouter(props: IMainRouterProps) {

    if(!props.appInitialized){
        return(
            <Fragment>
                <Fallback />
            </Fragment>
        )
    }

    props.roles.push('Undersupply') // Для теста. Убрать после замены 'services' на 'roles'!!!!!!!!!!!!!!!!!!!!!

    const routers_unauthorized = unauthorizedZone(props.roles)
    const routers_authorized = authorizedZone(props.roles)

    return (<Suspense fallback={<Fallback />}>
                <Switch>
                    {
                        props.appInitialized && props.accessToken ? (
                                <Fragment>
                                    {                                    
                                        routers_authorized.map(({ key, exact, path, component }) => (
                                            <Route key={key} exact={exact} path={path} component={component} />
                                    ))}
                                </Fragment>
                            )
                            : (
                                props.appInitialized ? (
                                    <Fragment>
                                        {routers_unauthorized.map(({ key, exact, path, component }) => (
                                            <Route key={key} exact={exact} path={path} component={component} />
                                        ))}
                                    </Fragment>
                                    )
                                    : (
                                        <Fragment>
                                        </Fragment>
                                    )
                            )
                    }
                </Switch>
            </Suspense>              
    )
}

const mapStateToProps = (state: IRootState): IMainRouterProps => ({
    accessToken: state.auth.access_token,
    appInitialized: state.app.Initialized,
    roles: state.user.roles
})

export default connect(mapStateToProps)(MainRouter)


