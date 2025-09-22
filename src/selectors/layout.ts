/* eslint-disable */
import { useSelector } from 'react-redux';

import { authorizedServices, Services } from 'base/router';
import { LINK_TO_1C_DEV, LINK_TO_1C_PROD } from 'const/constants';
import { ReactComponent as AppealsIcon } from 'icons/appeals.svg';
import { ReactComponent as AssortmentIcon } from 'icons/assortment.svg';
import { ReactComponent as MainIcon } from 'icons/main.svg';
import { ReactComponent as ManagementIcon } from 'icons/management.svg';
import { ReactComponent as MerchandisingIcon } from 'icons/merchandising.svg';
import { ReactComponent as NomenclatureIcon } from 'icons/nomenclature.svg';
// import { ReactComponent as OvhIcon } from 'icons/ovh.svg';
import { ReactComponent as PersonalDataIcon } from 'icons/personal-data.svg';
import { IRootState } from 'redux/reducers/state';
import { createSelector } from 'reselect';
import { IMenu, IMenuItem, ISupplier, IUser, MenuKeys } from 'types';

const selectRoles = (state: IRootState) => state.user.roles;
export const selectMenuFoldState = (state: IRootState) => state.app.MenuFold;

const getOneCBaseUrl = (userOneCUrl: string): string => {
    const isProdOneC = userOneCUrl === 'http://rn-lkp.samberi.com/lkp/hs/api/';
    return isProdOneC ? LINK_TO_1C_PROD : LINK_TO_1C_DEV;
};

export const menuItems = (roles: string[]): IMenuItem[] => {
    const { lkp_1cUrl, currentSupplier } = useSelector((state: IRootState) => state.user);
    const userCurrentSupplier = currentSupplier?.value || '';
    const oneCBaseUrl = getOneCBaseUrl(lkp_1cUrl || '');
    const authServices = authorizedServices(roles);
    const menu: IMenuItem[] = [
        {
            key: MenuKeys.Main,
            link: '/',
            title: 'Главная',
            icon: MainIcon,
            itAntIcon: true,
            hasSeveralTitles: false,
        },
    ];

    if (authServices.has(Services.form)) {
        menu.push({
            key: MenuKeys.Form,
            link: authServices.get(Services.form).path,
            title: authServices.get(Services.form).title,
            icon: authServices.get(Services.form).icon_mini,
            itAntIcon: authServices.get(Services.form).itAntIcon,
            hasSeveralTitles: false,
        });
    }

    if (authServices.has(Services.supplierUndersupply)) {
        menu.push({
            key: MenuKeys.SupplierUndersupply,
            link: authServices.get(Services.supplierUndersupply).path,
            title: authServices.get(Services.supplierUndersupply).title,
            icon: authServices.get(Services.supplierUndersupply).icon_mini,
            itAntIcon: authServices.get(Services.supplierUndersupply).itAntIcon,
            hasSeveralTitles: false,
        });
    }

    if (authServices.has(Services.scheduleDelivery)) {
        menu.push({
            key: MenuKeys.ScheduleDelivery,
            link: authServices.get(Services.scheduleDelivery).path,
            title: authServices.get(Services.scheduleDelivery).title,
            icon: authServices.get(Services.scheduleDelivery).icon_mini,
            itAntIcon: authServices.get(Services.scheduleDelivery).itAntIcon,
            hasSeveralTitles: false,
        });
    }

    if (authServices.has(Services.invoice)) {
        menu.push({
            key: MenuKeys.Invoice,
            link: authServices.get(Services.invoice).path,
            title: authServices.get(Services.invoice).title,
            icon: authServices.get(Services.invoice).icon_mini,
            itAntIcon: authServices.get(Services.invoice).itAntIcon,
            hasSeveralTitles: false,
        });
    }

    if (authServices.has(Services.priceChange)) {
        menu.push({
            key: MenuKeys.PriceChange,
            link: authServices.get(Services.priceChange).path,
            title: authServices.get(Services.priceChange).title,
            icon: authServices.get(Services.priceChange).icon_mini,
            itAntIcon: authServices.get(Services.priceChange).itAntIcon,
            hasSeveralTitles: false,
        });
    }

    if (authServices.has(Services.outsourcing)) {
        menu.push({
            key: MenuKeys.Outsourcing,
            link: authServices.get(Services.outsourcing).path,
            title: authServices.get(Services.outsourcing).title,
            icon: authServices.get(Services.outsourcing).icon_mini,
            itAntIcon: authServices.get(Services.outsourcing).itAntIcon,
            hasSeveralTitles: false,
        });
    }

    // захоркоженные ссылки в 1с ЛКП так как решение временное, если есть доступ к одному из сервисов кроме Аутсорс, то отображаем ссылки
    if (
        authServices.has(Services.priceChange) ||
        authServices.has(Services.invoice) ||
        authServices.has(Services.scheduleDelivery) ||
        authServices.has(Services.supplierUndersupply)
    ) {
        menu.push(
            {
                key: 'supplier-nomenclature' as MenuKeys,
                link: oneCBaseUrl,
                title: ['Формирование номенклатуры', 'Ассортиментная матрица'],
                icon: [NomenclatureIcon, AssortmentIcon],
                itAntIcon: false,
                isNewTab: true,
                hasSeveralTitles: true,
            },
            {
                key: 'supplier-merchandising' as MenuKeys,
                link: 'https://suppliers.samberi.com/upravlenie-akkauntom/',
                title: 'Мерчандайзинг',
                icon: MerchandisingIcon,
                itAntIcon: false,
                isNewTab: true,
                hasSeveralTitles: false,
            },
            // TODO временно скрыто
            // {
            //     key: 'supplier-dataOVH' as MenuKeys,
            //     link: 'https://suppliers.samberi.com/upravlenie-akkauntom/',
            //     title: 'Данные ОВХ',
            //     icon: OvhIcon,
            //     itAntIcon: false,
            //     isNewTab: true,
            // },
        );
    }

    // захоркодкоженные ссылка на старый портал ЛКП, если пользователь авторизован
    if (userCurrentSupplier) {
        menu.push(
            {
                key: 'supplier-account-management' as MenuKeys,
                link: 'https://suppliers.samberi.com/upravlenie-akkauntom/',
                title: 'Управление аккаунтом',
                icon: ManagementIcon,
                itAntIcon: false,
                isNewTab: true,
                hasSeveralTitles: false,
            },
            {
                key: 'supplier-personal-data' as MenuKeys,
                link: 'https://suppliers.samberi.com/personal-data/',
                title: 'Личные данные',
                icon: PersonalDataIcon,
                itAntIcon: false,
                isNewTab: true,
                hasSeveralTitles: false,
            },
            {
                key: 'supplier-request' as MenuKeys,
                link: 'https://suppliers.samberi.com/',
                title: 'Обращение поставщика',
                icon: AppealsIcon,
                itAntIcon: false,
                isNewTab: true,
                hasSeveralTitles: false,
            },
        );
    }

    return menu;
};

// Необходимо реализовать соответствие с типами
const selectMenu = (pathname: string, roles: string[], menuFold: boolean): IMenu => {
    const _menu = menuItems(roles);

    const selectedMenu = _menu.find((m) => m.link === pathname);
    if (selectedMenu) {
        return {
            selectedKeys: selectedMenu.key,
            menuItems: _menu,
            menuFold,
            pathname,
        };
    }

    return {
        selectedKeys: MenuKeys.SupplierTasks,
        menuItems: _menu,
        menuFold,
        pathname,
    };
};

export const menuSelector = (location: string) =>
    createSelector([selectRoles, selectMenuFoldState], (roles, menuFold) =>
        selectMenu(location, roles, menuFold),
    );

export const selectUserState = (state: IRootState) => state.user;

export const selectSupplierWithIdState = (state: IUser, id: string): ISupplier => {
    const supplier = state.suppliers.find((supplier) => supplier.id === id);
    return supplier || state.currentSupplier;
};
