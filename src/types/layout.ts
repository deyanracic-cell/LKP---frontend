/* eslint-disable */

import { FunctionComponent, SVGProps } from 'react';

export enum MenuKeys {
    Main = 'main',
    SupplierTasks = 'supplier-tasks',
    SupplierUndersupply = 'supplier-undersupply',
    ScheduleDelivery = 'schedule-delivery',
    Invoice = 'supplier-invoice',
    PriceChange = 'supplier-price',
    Form = 'form',
    Outsourcing = 'supplier-outsourcing',
    NomenclatureAndAssortment = 'supplier-nomenclature-and-assortment',
    Merchandising = 'supplier-merchandising',
    SupplierOvh = 'supplier-dataOVH',
    PersonalData = 'supplier-personal-data',
    SupplierAccountManagement = 'supplier-account-management',
    SupplierAccessRights = 'supplier-access-rights',
    SupplierRequest = 'supplier-request',
}

export interface IMenuItem {
    key: MenuKeys;
    link: string;
    title: string | string[];
    icon:
        | FunctionComponent<SVGProps<SVGSVGElement> & { title?: string }>
        | FunctionComponent<SVGProps<SVGSVGElement> & { title?: string }>[];
    itAntIcon: boolean;
    isNewTab?: boolean;
    hasSeveralTitles?: boolean;
}

export interface IMenu {
    menuItems: IMenuItem[];
    selectedKeys: MenuKeys;
    menuFold: boolean;
    pathname: string;
}
