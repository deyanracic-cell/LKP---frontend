/* eslint-disable */

import { IUser, ISupplier } from 'types';

export interface ISupplierInfo {
    // name: string
    // menuFold: boolean
    searchText: string;
    handleSearch: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

export enum MenuKeys {
    Main = 'main',
    SupplierTasks = 'supplier-tasks',
    SupplierUndersupply = 'supplier-undersupply',
    ScheduleDelivery = 'schedule-delivery',
    Invoice = 'supplier-invoice',
    PriceChange = 'supplier-price',
    Form = 'form',
    Outsourcing = 'supplier-outsourcing',
}

export interface IMenuItem {
    key: MenuKeys;
    link: string;
    title: string;
    icon: any;
    itAntIcon: boolean;
    isNewTab?: boolean;
}
export interface IMenu {
    menuItems: IMenuItem[];
    selectedKeys: MenuKeys;
    menuFold: boolean;
    pathname: string;
}

export interface ILayout {
    user: IUser;
}

export interface ILoginProps {
    user: IUser;
    menuFold: boolean;
    logout: () => void;
    editCollapsed: () => void;
    editSupplier: (supplier: ISupplier) => void;
}
