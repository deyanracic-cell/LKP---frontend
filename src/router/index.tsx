import React, { Suspense, Fragment } from 'react'
import { connect } from 'react-redux'
import { Router, Route, Switch } from 'react-router-dom'
import { history } from 'redux/store'
import Fallback from 'components/common/fallback'
import { IRootState } from 'redux/reducers/state'
import { IMainRouterProps } from 'types/route'
import 'antd/dist/antd.css'


const LoginPage = React.lazy(() => import('pages/auth/login'));
const HomePage = React.lazy(() => import('pages/home'));
const UndersupplyPage = React.lazy(() => import('pages/undersupply'));

function MainRouter(props: IMainRouterProps) {

    if(!props.appInitialized){
        return(
            <Fragment>
                <Fallback />
            </Fragment>
        )
    }

    return (
        <Router history={history}>
            <Suspense fallback={<Fallback />}>
                <Switch>
                    {
                        props.appInitialized && props.accessToken ? (
                                <Fragment>
                                    <Route exact path="/" component={ HomePage } />
                                    {/*<Route path='/undersupply' component={ UndersupplyPage }/>*/}
                                    {/*<Route path='/' component={ UndersupplyPage }/>*/}
                                </Fragment>
                            )
                            : (
                                props.appInitialized ? (
                                    <Fragment>
                                        <Route exact path="/" component={ LoginPage } />
                                        <Route exact path="/login" component={ LoginPage } />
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
        </Router>
    )
}

const mapStateToProps = (state: IRootState): IMainRouterProps => ({
    accessToken: state.auth.access_token,
    appInitialized: state.app.Initialized
})

export default connect(mapStateToProps)(MainRouter)


