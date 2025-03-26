/* eslint-disable */

import React, { Suspense } from "react"
import { Route, Routes } from "react-router-dom"
import Fallback from "components/common/fallback"
import { IRouterProps } from "types/route"
import {
    authorizedServicesIroute,
    unauthorizedServicesIroute,
} from "base/router"
import { authorizedZone, unauthorizedZoneIroute } from "./main/routers"
import NotFound from "components/common/notFound/notFound"

export const Router: React.FC<IRouterProps> = (props: IRouterProps) => {
    const authServices = authorizedServicesIroute(props.roles)
    const authRoutes = authorizedZone(props.roles)
    const unauthServices = unauthorizedServicesIroute()
    const unauthRoutes = unauthorizedZoneIroute()
    return (
        <Suspense fallback={<Fallback />}>
            <Routes>
                {props.appInitialized && props.accessToken ? (
                    <>
                        {authRoutes.concat(authServices).map((service) => (
                            <Route
                                path={service.path}
                                key={service.key}
                                element={<service.Component />}
                            />
                        ))}
                        <Route path={"*"} element={<NotFound />} />
                    </>
                ) : props.appInitialized ? (
                    <>
                        {unauthRoutes.concat(unauthServices).map((service) => (
                            <Route
                                path={service.path}
                                key={service.key}
                                element={<service.Component />}
                            />
                        ))}
                        <Route path={"*"} element={<NotFound />} />
                    </>
                ) : (
                    ""
                )}
                {/* <Route
            path={"*"}
            element={<NotFound/>} /> */}
            </Routes>
        </Suspense>
    )
}
