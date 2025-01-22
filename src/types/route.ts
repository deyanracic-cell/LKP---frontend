/* eslint-disable */

import { RouteProps } from "react-router-dom"

export type IRouter = RouteProps & {
    // export interface IRouter extends RouteProps {
    accessToken: string | null
    appInitialized: boolean
    roles: string[]
    needChkLegitimacy: boolean
}

export type IRouterProps = IRouter & {
    // export interface IRouterProps extends IRouter {
    unauthorizedZone: IRoute[]
    authorizedZone: IRoute[]
}

export interface IRoute {
    key: number
    path: string
    Component: any
    exact: boolean
}
