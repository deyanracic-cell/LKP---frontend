import { IHome, IAuth, IUser, IApp } from "types";

export interface IRootState {
    router: any,
    api: any,
    app: IApp
    home: IHome,
    auth: IAuth,
    user: IUser
}