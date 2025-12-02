/* eslint-disable */

import {
    IApp,
    IAuth,
    ICommon,
    IMain,
    IOutsourcingState,
    IScheduleDelivery,
    IServices,
    IStateInvoices,
    IStatePriceChange,
    IUndersupply,
    IUser,
} from 'types';

import {
    IMerchandisersFiltersState,
    IMerchandisersState,
    IMerchandisingScheduleDetailState,
} from '../slices/merchandising';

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

    // Мерчандайзинг
    // детали графика
    merchandisingScheduleDetail: IMerchandisingScheduleDetailState;
    // мерчандайзеры
    merchandisers: IMerchandisersState;
    // фильтры по мерчандайзерам
    merchandisersFilters: IMerchandisersFiltersState;
}
