/* eslint-disable */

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
    IStatePriceChange,
    IOutsourcingState,
} from 'types';

export interface IRootState {
    api: any;
    app: IApp;
    main: IMain;
    auth: IAuth;
    user: IUser;
    undersupply: IUndersupply;
    common: ICommon;
    services: IServices;
    schedule: IScheduleDelivery;
    invoices: IStateInvoices;
    priceChange: IStatePriceChange;
    outsourcing: IOutsourcingState;
    apiSlice: any;
}
