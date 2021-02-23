import { IMain, IAuth, IUser, IApp, IUndersupply, ICommon } from "types";

export interface IRootState {
    router: any,
    api: any,
    app: IApp
    main: IMain,
    auth: IAuth,
    user: IUser,
    undersupply: IUndersupply,
    common: ICommon,
}