import { RouteProps } from "react-router-dom"

export interface IRouter extends RouteProps {
    accessToken: string | null
    appInitialized: boolean
    roles: string[]
    needChkLegitimacy: boolean

}

export interface IRouterProps extends IRouter {
    unauthorizedZone: IRoute[],
    authorizedZone: IRoute[]
}

export interface IRoute {
    key: number
    path: string
    component: React.LazyExoticComponent<() => JSX.Element>
    exact: boolean
}
