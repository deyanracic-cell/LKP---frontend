import { RouteProps } from "react-router-dom";
import { IAuth } from "./auth";

export interface IMainRouterProps extends RouteProps {
    accessToken: string | null,
    appInitialized: boolean
}
