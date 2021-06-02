import React, { Suspense, Fragment } from 'react'
import { Route, Switch } from 'react-router-dom'
import Fallback from 'components/common/fallback'
import { IRouterProps } from 'types/route'
import 'antd/dist/antd.css'

export const Router: React.FC<IRouterProps> = (props: IRouterProps) => {
    // if (!props.appInitialized) {
    //     return (
    //         <Fragment>
    //             <Fallback />
    //         </Fragment>
    //     )
    // }

    return (
        <Suspense fallback={<Fallback />}>
            <Switch>
                {props.appInitialized && props.accessToken ? (
                    <Fragment>
                        {props.authorizedZone.map(
                            ({ key, exact, path, component }) => (
                                <Route
                                    key={key}
                                    exact={exact}
                                    path={path}
                                    component={component}
                                />
                            )
                        )}
                    </Fragment>
                ) : props.appInitialized ? (
                    <Fragment>
                        {props.unauthorizedZone.map(
                            ({ key, exact, path, component }) => (
                                <Route
                                    key={key}
                                    exact={exact}
                                    path={path}
                                    component={component}
                                />
                            )
                        )}
                    </Fragment>
                ) : (
                    <Fragment></Fragment>
                )}
            </Switch>
        </Suspense>
    )
}
