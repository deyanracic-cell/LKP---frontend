import { IHome, IAuth, IUser, IApp, IUndersupply } from "types";

export interface IRootState {
    router: any,
    api: any,
    app: IApp
    home: IHome,
    auth: IAuth,
    user: IUser,
    undersupply: IUndersupply,
}