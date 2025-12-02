/* eslint-disable */
import React, { lazy } from 'react';

import { TeamOutlined } from '@ant-design/icons';
import { ReactComponent as DocumentManagerIcon } from 'icons/document-manager.svg';
import { ReactComponent as DocumentManagerMiniIcon } from 'icons/document-manager-mini.svg';
import { ReactComponent as OutsorsIcon } from 'icons/outsors.svg';
import { ReactComponent as RevaluationIcon } from 'icons/revaluation.svg';
import { ReactComponent as ShortagesIcon } from 'icons/shortages.svg';
import { ReactComponent as SupplyIcon } from 'icons/supply.svg';
import { ReactComponent as UndersupplyIcon } from 'icons/undersupply.svg';
import { ReactComponent as MerchandisingIcon } from 'icons/merchandising.svg';
import { IRoute } from 'types/route';

const UndersupplyPage = React.lazy(() => import('pages/undersupply'));
const PenaltyRegistry = React.lazy(() => import('pages/penaltyRegistry'));
const UndersupplyReport = React.lazy(() => import('pages/undersupplyReport'));
const ScheduleDelivery = React.lazy(() => import('pages/scheduleDelivery'));
const Invoice = React.lazy(() => import('pages/invoice'));
const PriceChange = React.lazy(() => import('pages/priceChange'));
const PriceChangeApplication = React.lazy(() => import('pages/priceChangeApplication'));

const Outsourcing = React.lazy(() => import('pages/outsourcing'));
const OutsourcingSheetCompletedReport = React.lazy(
    () => import('containers/services/outsourcing/reports/sheetcompleted'),
);
const OutsourcingPlanFactReport = React.lazy(
    () => import('containers/services/outsourcing/reports/planfact'),
);
const OutsourcingSheetWorkRaitingReport = React.lazy(
    () => import('containers/services/outsourcing/reports/workrating'),
);
const OutsourcingApplicationsReport = React.lazy(
    () => import('containers/services/outsourcing/reports/application'),
);

const MerchandisersPage = lazy(() => import('pages/MerchandisersPage'));
const MerchandisingSchedulePage = lazy(() => import('pages/MerchandisingSchedulePage'));
const MerchandisingScheduleDetailPage = lazy(() => import('pages/MerchandisingScheduleDetailPage'));

const MerchandisingProductivityReport = lazy(() => import('pages/MerchandisingProductivityReport'));
const MerchandisingScheduleReport = lazy(() => import('pages/MerchandisingScheduleReport'));
const MerchandisersDeactivationReport = lazy(() => import('pages/MerchandisersDeactivationReport'));

export enum Services {
    supplierUndersupply = 'undersupply',
    penaltyregistry = 'penaltyregistry',
    undersupplyReport = 'undersupplyReport',
    scheduleDelivery = 'scheduleDelivery',
    invoice = 'invoice',
    priceChange = 'priceChange',
    priceChangeApplication = 'priceChangeApplication',
    form = 'form',
    outsourcing = 'outsourcing',
    outsourcingSheetCompletedReport = 'outsourcingSheetCompletedReport',
    outsourcingPlanFactReport = 'outsourcingPlanFactReport',
    outsourcingSheetWorkRaitingReport = 'outsourcingSheetWorkRaitingReport',
    outsourcingApplicationsReport = 'outsourcingApplicationsReport',
    merchandising = 'merchandising',
    merchandisingDetail = 'merchandisingDetail',
    merchandisers = 'merchandisers',
    merchandisingProductivityReport = 'merchandisingProductivityReport',
    merchandisingScheduleReport = 'merchandisingScheduleReport',
    merchandisersDeactivationReport = 'merchandisersDeactivationReport',
}

export const authorizedServices = (roles: string[]) => {
    const arr = new Map();

    if (roles.indexOf('supplier-undersupply') > -1) {
        arr.set(Services.supplierUndersupply, {
            exact: true,
            path: '/services/undersupply',
            component: UndersupplyPage,
            title: 'Недопоставки',
            icon: ShortagesIcon,
            icon_mini: ShortagesIcon,
            itAntIcon: false,
        });
        arr.set(Services.penaltyregistry, {
            exact: true,
            path: '/services/undersupply/penaltyregistry',
            component: PenaltyRegistry,
            title: 'Реестр штрафов',
            itAntIcon: false,
        });
        arr.set(Services.undersupplyReport, {
            exact: true,
            path: '/services/undersupplyReport',
            component: UndersupplyReport,
            icon: UndersupplyIcon,
            title: 'Уровень сервиса',
            itAntIcon: false,
        });
    }

    if (roles.indexOf('supplier-schedule_delivery') > -1) {
        arr.set(Services.scheduleDelivery, {
            exact: true,
            path: '/services/scheduleDelivery',
            component: ScheduleDelivery,
            title: 'График поставки',
            icon: SupplyIcon,
            icon_mini: SupplyIcon,
            itAntIcon: true,
        });
    }

    if (roles.indexOf('supplier-invoice') > -1) {
        arr.set(Services.invoice, {
            exact: true,
            path: '/services/invoice',
            component: Invoice,
            title: 'Диспетчер документов',
            icon: DocumentManagerIcon,
            icon_mini: DocumentManagerMiniIcon,
            itAntIcon: false,
        });
    }

    if (roles.indexOf('supplier-pricelist') > -1) {
        arr.set(Services.priceChange, {
            exact: true,
            path: '/services/priceChange',
            component: PriceChange,
            title: 'Переоценка',
            icon: RevaluationIcon,
            icon_mini: RevaluationIcon,
            itAntIcon: false,
        });
        arr.set(Services.priceChangeApplication, {
            exact: true,
            path: '/services/application',
            component: PriceChangeApplication,
            title: 'Заявка',
            icon: RevaluationIcon,
            itAntIcon: false,
        });
    }

    if (roles.indexOf('supplier-outsourcing') > -1) {
        arr.set(Services.outsourcing, {
            exact: true,
            path: '/services/outsourcing',
            component: Outsourcing,
            title: 'Аутсорс',
            icon: OutsorsIcon,
            icon_mini: OutsorsIcon,
            itAntIcon: true,
        });
        arr.set(Services.outsourcingSheetCompletedReport, {
            exact: true,
            path: '/services/outsourcing/reports/sheetcompleted',
            component: OutsourcingSheetCompletedReport,
            icon: TeamOutlined,
            title: 'Уровень сервиса',
            itAntIcon: false,
        });
        arr.set(Services.outsourcingPlanFactReport, {
            exact: true,
            path: '/services/outsourcing/reports/pf',
            component: OutsourcingPlanFactReport,
            icon: TeamOutlined,
            title: 'План-факт расхождения',
            itAntIcon: false,
        });
        arr.set(Services.outsourcingSheetWorkRaitingReport, {
            exact: true,
            path: '/services/outsourcing/reports/workraiting',
            component: OutsourcingSheetWorkRaitingReport,
            icon: TeamOutlined,
            title: 'Отчет оценки качества работ',
            itAntIcon: false,
        });
        arr.set(Services.outsourcingApplicationsReport, {
            exact: true,
            path: '/services/outsourcing/reports/applications',
            component: OutsourcingApplicationsReport,
            icon: TeamOutlined,
            title: 'Заявки',
            itAntIcon: false,
        });
    }

    if (roles.indexOf('supplier-merchandising') > -1) {
        arr.set(Services.merchandising, {
            exact: true,
            path: '/services/merchandising',
            component: MerchandisingSchedulePage,
            title: 'Мерчандайзинг',
            icon: MerchandisingIcon,
            icon_mini: MerchandisingIcon,
            itAntIcon: false,
        });

        arr.set(Services.merchandisers, {
            exact: true,
            path: '/services/merchandising/merchandisers',
            component: MerchandisersPage,
            title: 'Мерчандайзинг/сотрудники',
            icon: MerchandisingIcon,
            icon_mini: MerchandisingIcon,
            itAntIcon: false,
        });

        arr.set(Services.merchandisersDeactivationReport, {
            exact: false,
            path: '/services/merchandising/merchandisers/reports/deactivation',
            component: MerchandisersDeactivationReport,
            title: 'Мерчандайзинг/отчет деактивации мерчандайзера',
            icon: MerchandisingIcon,
            icon_mini: MerchandisingIcon,
            itAntIcon: false,
        });

        arr.set(Services.merchandisingProductivityReport, {
            exact: false,
            path: '/services/merchandising/reports/productivity/',
            component: MerchandisingProductivityReport,
            title: 'Мерчандайзинг/Отчет по продуктивности',
            icon: MerchandisingIcon,
            icon_mini: MerchandisingIcon,
            itAntIcon: false,
        });

        arr.set(Services.merchandisingScheduleReport, {
            exact: false,
            path: '/services/merchandising/reports/schedule',
            component: MerchandisingScheduleReport,
            title: 'Мерчандайзинг/Отчет график работы мерчандайзеров',
            icon: MerchandisingIcon,
            icon_mini: MerchandisingIcon,
            itAntIcon: false,
        });

        arr.set(Services.merchandisingDetail, {
            exact: false,
            path: '/services/merchandising/:id',
            component: MerchandisingScheduleDetailPage,
            title: 'Мерчандайзинг',
            icon: MerchandisingIcon,
            icon_mini: MerchandisingIcon,
            itAntIcon: false,
        });
    }
    return arr;
};

export const authorizedServicesIroute = (roles: string[]): IRoute[] => {
    const services: IRoute[] = [];
    const arr = authorizedServices(roles);
    let i = 0;
    arr.forEach((value) => {
        i++;
        services.push({
            key: i,
            exact: value.exact,
            path: value.path,
            Component: value.component,
        });
    });
    return services;
};

export const unauthorizedServicesIroute = (): IRoute[] => {
    return [];
};
