import { authorizedServices, Services } from 'base/router';
import { ReactComponent as AppealsIcon } from 'icons/appeals.svg';
import { ReactComponent as AssortmentIcon } from 'icons/assortment.svg';
import { ReactComponent as KeyIcon } from 'icons/key.svg';
import { ReactComponent as MainIcon } from 'icons/main.svg';
import { ReactComponent as ManagementIcon } from 'icons/management.svg';
import { ReactComponent as MerchandisingIcon } from 'icons/merchandising.svg';
import { ReactComponent as NomenclatureIcon } from 'icons/nomenclature.svg';
import { ReactComponent as OvhIcon } from 'icons/ovh.svg';
import { ReactComponent as PersonalDataIcon } from 'icons/personal-data.svg';
import { IRootState } from 'redux/reducers/state';
import { createSelector } from 'reselect';
import { IMenu, IMenuItem, ISupplier, IUser, MenuKeys } from 'types';

// наименование ссылок, которые летят с бека
// "http://or-server.samberi.com/test_LKP_zavarin/hs/api/" - тестовая
// "http://rn-lkp.samberi.com/lkp/hs/api/" - продовская

const selectRoles = (state: IRootState) => state.user.roles;
export const selectMenuFoldState = (state: IRootState) => state.app.MenuFold;

const baseMenuItems: IMenuItem[] = [
    {
        key: MenuKeys.Main,
        link: '/',
        title: 'Главная',
        icon: MainIcon,
        itAntIcon: true,
    },
];

const serviceMenuConfig: Array<{ key: MenuKeys; service: Services }> = [
    { key: MenuKeys.Form, service: Services.form },
    { key: MenuKeys.SupplierUndersupply, service: Services.supplierUndersupply },
    { key: MenuKeys.ScheduleDelivery, service: Services.scheduleDelivery },
    { key: MenuKeys.Invoice, service: Services.invoice },
    { key: MenuKeys.PriceChange, service: Services.priceChange },
    { key: MenuKeys.Outsourcing, service: Services.outsourcing },
];

const supplierAccessServices = [
    Services.priceChange,
    Services.invoice,
    Services.scheduleDelivery,
    Services.supplierUndersupply,
];

const supplierSupportLinks: IMenuItem[] = [
    {
        key: 'supplier-nomenclature' as MenuKeys,
        link: 'https://suppliers.samberi.com/upravlenie-akkauntom/',
        title: 'Формирование номенклатуры',
        icon: NomenclatureIcon,
        itAntIcon: false,
        isNewTab: true,
    },
    {
        key: 'supplier-assortment' as MenuKeys,
        link: 'https://suppliers.samberi.com/upravlenie-akkauntom/',
        title: 'Ассортиментная матрица',
        icon: AssortmentIcon,
        itAntIcon: false,
        isNewTab: true,
    },
    {
        key: 'supplier-merchandising' as MenuKeys,
        link: 'https://suppliers.samberi.com/upravlenie-akkauntom/',
        title: 'Мерчандайзинг',
        icon: MerchandisingIcon,
        itAntIcon: false,
        isNewTab: true,
    },
    {
        key: 'supplier-dataOVH' as MenuKeys,
        link: 'https://suppliers.samberi.com/upravlenie-akkauntom/',
        title: 'Данные ОВХ',
        icon: OvhIcon,
        itAntIcon: false,
        isNewTab: true,
    },
];

export const supplierPortalMenuItems: IMenuItem[] = [
    {
        key: 'supplier-personal-data' as MenuKeys,
        link: 'https://suppliers.samberi.com/personal-data/',
        title: 'Личные данные',
        icon: PersonalDataIcon,
        itAntIcon: false,
        isNewTab: true,
    },
    {
        key: 'supplier-account-management' as MenuKeys,
        link: 'https://suppliers.samberi.com/upravlenie-akkauntom/',
        title: 'Управление аккаунтом',
        icon: ManagementIcon,
        itAntIcon: false,
        isNewTab: true,
    },
    {
        key: 'supplier-access-rights' as MenuKeys,
        link: 'https://suppliers.samberi.com/',
        title: 'Права доступа',
        icon: KeyIcon,
        itAntIcon: false,
        isNewTab: true,
    },
    {
        key: 'supplier-request' as MenuKeys,
        link: 'https://suppliers.samberi.com/',
        title: 'Обращение поставщика',
        icon: AppealsIcon,
        itAntIcon: false,
        isNewTab: true,
    },
];

const buildServiceMenuItems = (
    authServices: ReturnType<typeof authorizedServices>,
): IMenuItem[] => {
    return serviceMenuConfig.reduce<IMenuItem[]>((items, { key, service }) => {
        const serviceData = authServices.get(service);

        if (!serviceData) {
            return items;
        }

        items.push({
            key,
            link: serviceData.path,
            title: serviceData.title,
            icon: serviceData.icon_mini,
            itAntIcon: serviceData.itAntIcon,
        });

        return items;
    }, []);
};

const hasSupplierSupportAccess = (authServices: ReturnType<typeof authorizedServices>): boolean =>
    supplierAccessServices.some((service) => authServices.has(service));

export const menuItems = (roles: string[]): IMenuItem[] => {
    const authServices = authorizedServices(roles);
    const menu: IMenuItem[] = [...baseMenuItems, ...buildServiceMenuItems(authServices)];

    if (hasSupplierSupportAccess(authServices)) {
        menu.push(...supplierSupportLinks);
    }

    return menu;
};

const selectMenu = (pathname: string, roles: string[], menuFold: boolean): IMenu => {
    const currMenu = menuItems(roles);

    const selectedMenu = currMenu.find((m) => m.link === pathname);
    if (selectedMenu) {
        return {
            selectedKeys: selectedMenu.key,
            menuItems: currMenu,
            menuFold,
            pathname,
        };
    }

    return {
        selectedKeys: MenuKeys.SupplierTasks,
        menuItems: currMenu,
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
    // eslint-disable-next-line no-shadow
    const supplier = state.suppliers.find((supplier) => supplier.id === id);
    return supplier || state.currentSupplier;
};
