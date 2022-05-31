import {
    IMain,
    IAuth,
    IUser,
    IApp,
    IUndersupply,
    ICommon,
    IServices,
    IScheduleDelivery,
    IStateInvoices,
    IStatePriceChange
} from 'types'

export interface IRootState {
    router: any
    api: any
    app: IApp
    main: IMain
    auth: IAuth
    user: IUser
    undersupply: IUndersupply
    common: ICommon
    services: IServices
    schedule: IScheduleDelivery
    invoices: IStateInvoices
    priceChange: IStatePriceChange
}
