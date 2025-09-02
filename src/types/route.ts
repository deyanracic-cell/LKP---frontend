/* eslint-disable */

import { RouteProps } from 'react-router-dom';

export type IRouter = RouteProps & {
    accessToken: string | null;
    appInitialized: boolean;
    roles: string[];
    needChkLegitimacy: boolean;
};

export interface IRoute {
    key: number;
    path: string;
    Component: any;
    exact: boolean;
}

export type IRouterProps = IRouter & {
    unauthorizedZone: IRoute[];
    authorizedZone: IRoute[];
};
