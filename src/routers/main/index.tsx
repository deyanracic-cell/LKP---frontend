/* eslint-disable */

import React from "react"
import { shallowEqual, useSelector } from "react-redux"
import { IRootState } from "redux/reducers/state"
import { IRouter, IRouterProps } from "types/route"
import { unauthorizedZone, authorizedZone } from "routers/main/routers"
import { Router } from "routers/router"

const selectAppState = (state: IRootState): IRouter => ({
    accessToken: state.auth.accessToken,
    appInitialized: state.app.Initialized,
    roles: state.user.roles,
    needChkLegitimacy: state.user.needChkLegitimacy,
})

export default function MainRouter() {
    const appState = useSelector(selectAppState, shallowEqual)
    const routerProps: IRouterProps = {
        ...appState,
        unauthorizedZone: unauthorizedZone(),
        authorizedZone: authorizedZone(appState.roles),
    }
    return <Router {...routerProps} />
}
