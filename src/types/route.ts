import { RouteProps } from "react-router-dom"

export interface IMainRouterProps extends RouteProps {
    accessToken: string | null,
    appInitialized: boolean,
    roles: string[]
}

export interface IRoute {
    key: number,
    path: string,
    component: React.LazyExoticComponent<() => JSX.Element>
    exact: boolean
}
