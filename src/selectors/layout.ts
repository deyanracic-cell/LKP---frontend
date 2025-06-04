/* eslint-disable */

import { IRootState } from "redux/reducers/state"
import { IMenu, IMenuItem, ISupplier, IUser, MenuKeys } from "types"
import { createSelector } from "reselect"
import { ReactComponent as AppealsIcon } from "icons/appeals.svg"
import { ReactComponent as AssortmentIcon } from "icons/assortment.svg"
import { ReactComponent as MainIcon } from "icons/main.svg"
import { ReactComponent as ManagementIcon } from "icons/management.svg"
import { ReactComponent as MerchandisingIcon } from "icons/merchandising.svg"
import { ReactComponent as NomenclatureIcon } from "icons/nomenclature.svg"
import { ReactComponent as OvhIcon } from "icons/ovh.svg"
import { ReactComponent as PersonalDataIcon } from "icons/personal-data.svg"
import { authorizedServices, Services } from "base/router"
import { useSelector } from "react-redux"

const selectRoles = (state: IRootState) => state.user.roles
export const selectMenuFoldState = (state: IRootState) => state.app.MenuFold

export const menuItems = (roles: string[]): IMenuItem[] => {
    const user1cUrl = useSelector((state: IRootState) => {
        return state.user.lkp_1cUrl
    })
    const userCurrentSupplier = useSelector((state: IRootState) => {
        return state.user.currentSupplier?.value
    })

    // наименовение ссылок которые летят с бека
    // "http://or-server.samberi.com/test_LKP_zavarin/hs/api/" - тестовая
    // "http://rn-lkp.samberi.com/lkp/hs/api/" - продовская
    // пришлось писать такой костыль (т.к. временное решение и иного решения не было)
    const isProduction1cURl =
        user1cUrl === "http://rn-lkp.samberi.com/lkp/hs/api/"
    const menu = []
    const authServices = authorizedServices(roles)
    menu.push({
        key: MenuKeys.Main,
        link: "/",
        title: "Главная",
        icon: MainIcon,
        itAntIcon: true,
    })
    if (authServices.has(Services.form))
        menu.push({
            key: MenuKeys.Form,
            link: authServices.get(Services.form).path,
            title: authServices.get(Services.form).title,
            icon: authServices.get(Services.form).icon_mini,
            itAntIcon: authServices.get(Services.form).itAntIcon,
        })
    if (authServices.has(Services.supplierUndersupply))
        menu.push({
            key: MenuKeys.SupplierUndersupply,
            link: authServices.get(Services.supplierUndersupply).path,
            title: authServices.get(Services.supplierUndersupply).title,
            icon: authServices.get(Services.supplierUndersupply).icon_mini,
            itAntIcon: authServices.get(Services.supplierUndersupply).itAntIcon,
        })
    if (authServices.has(Services.scheduleDelivery))
        menu.push({
            key: MenuKeys.ScheduleDelivery,
            link: authServices.get(Services.scheduleDelivery).path,
            title: authServices.get(Services.scheduleDelivery).title,
            icon: authServices.get(Services.scheduleDelivery).icon_mini,
            itAntIcon: authServices.get(Services.scheduleDelivery).itAntIcon,
        })
    if (authServices.has(Services.invoice))
        menu.push({
            key: MenuKeys.Invoice,
            link: authServices.get(Services.invoice).path,
            title: authServices.get(Services.invoice).title,
            icon: authServices.get(Services.invoice).icon_mini,
            itAntIcon: authServices.get(Services.invoice).itAntIcon,
        })
    if (authServices.has(Services.priceChange))
        menu.push({
            key: MenuKeys.PriceChange,
            link: authServices.get(Services.priceChange).path,
            title: authServices.get(Services.priceChange).title,
            icon: authServices.get(Services.priceChange).icon_mini,
            itAntIcon: authServices.get(Services.priceChange).itAntIcon,
        })
    if (authServices.has(Services.outsourcing))
        menu.push({
            key: MenuKeys.Outsourcing,
            link: authServices.get(Services.outsourcing).path,
            title: authServices.get(Services.outsourcing).title,
            icon: authServices.get(Services.outsourcing).icon_mini,
            itAntIcon: authServices.get(Services.outsourcing).itAntIcon,
        })
    // захоркоженные ссылки в 1с ЛКП так как решение временное, если есть доступ к одному из сервисов кроме Аутсорс, то отображаем ссылки
    if (
        authServices.has(Services.priceChange) ||
        authServices.has(Services.invoice) ||
        authServices.has(Services.scheduleDelivery) ||
        authServices.has(Services.supplierUndersupply)
    ) {
        menu.push(
            {
                key: "supplier-nomenclature" as MenuKeys,
                link: `${isProduction1cURl ? "https://lkp.samberi.com/lkp/#e1cib/app/Обработка.РабочийСтол_ЗаявкаНаИзменениеНоменклатуры" : "https://or-server.samberi.com/test_LKP_zavarin/ru_RU/#e1cib/app/Обработка.РабочийСтол_ЗаявкаНаИзменениеНоменклатуры"}`,
                title: "Формирование номенклатуры",
                icon: NomenclatureIcon,
                itAntIcon: false,
                isNewTab: true,
            },
            {
                key: "supplier-assortment" as MenuKeys,
                link: `${isProduction1cURl ? "https://lkp.samberi.com/lkp/#e1cib/app/Отчет.АссортиментнаяМатрицаПоставщика" : "https://or-server.samberi.com/test_LKP_zavarin/ru_RU/#e1cib/app/Обработка.РабочийСтол_ЗаявкаНаИзменениеНоменклатуры"}`,
                title: "Ассортиментная матрица",
                icon: AssortmentIcon,
                itAntIcon: false,
                isNewTab: true,
            },
            {
                key: "supplier-merchandising" as MenuKeys,
                link: `${isProduction1cURl ? "https://lkp.samberi.com/lkp/#e1cib/app/Обработка.РабочийСтол_Мерчендайзеры" : "https://or-server.samberi.com/test_LKP_zavarin/ru_RU/#e1cib/app/Обработка.РабочийСтол_Мерчендайзеры"}`,
                title: "Мерчандайзинг",
                icon: MerchandisingIcon,
                itAntIcon: false,
                isNewTab: true,
            },
            {
                key: "supplier-dataOVH" as MenuKeys,
                link: `${isProduction1cURl ? "https://lkp.samberi.com/lkp/#e1cib/app/ОбщаяФорма.ФормаОтчетаПоОВХ" : "https://or-server.samberi.com/test_LKP_zavarin/ru_RU/#e1cib/app/ОбщаяФорма.ФормаОтчетаПоОВХ"}`,
                title: "Данные ОВХ",
                icon: OvhIcon,
                itAntIcon: false,
                isNewTab: true,
            }
        )
    }

    // захоркодкоженные ссылка на старый портал ЛКП, если пользователь авторизован
    if (userCurrentSupplier) {
        menu.push(
            {
                key: "supplier-account-management" as MenuKeys,
                link: "https://suppliers.samberi.com/upravlenie-akkauntom/",
                title: "Управление аккаунтом",
                icon: ManagementIcon,
                itAntIcon: false,
                isNewTab: true,
            },
            {
                key: "supplier-personal-data" as MenuKeys,
                link: "https://suppliers.samberi.com/personal-data/",
                title: "Личные данные",
                icon: PersonalDataIcon,
                itAntIcon: false,
                isNewTab: true,
            },
            {
                key: "supplier-request" as MenuKeys,
                link: "https://suppliers.samberi.com/",
                title: "Обращение поставщика",
                icon: AppealsIcon,
                itAntIcon: false,
                isNewTab: true,
            }
        )
    }

    return menu
}

//Жесткая залепа для проверки функционала. Необходимо реализовать соответствие с типами
const selectMenu = (
    pathname: string,
    roles: string[],
    menuFold: boolean
): IMenu => {
    const _menu = menuItems(roles)

    const selectedMenu = _menu.find((m) => m.link === pathname)
    if (selectedMenu) {
        return {
            selectedKeys: selectedMenu.key,
            menuItems: _menu,
            menuFold: menuFold,
            pathname: pathname,
        }
    }

    return {
        selectedKeys: MenuKeys.SupplierTasks,
        menuItems: _menu,
        menuFold: menuFold,
        pathname: pathname,
    }
}

export const menuSelector = (location: string) =>
    createSelector([selectRoles, selectMenuFoldState], (roles, menuFold) =>
        selectMenu(location, roles, menuFold)
    )
export const selectUserState = (state: IRootState) => state.user
export const selectSupplierState = (state: IRootState) =>
    state.user.currentSupplier

export const selectRootrState = (state: IRootState) => state

export const selectSupplierWithIdState = (
    state: IUser,
    id: string
): ISupplier => {
    const supplier = state.suppliers.find((supplier) => supplier.id === id)
    return supplier ? supplier : state.currentSupplier
}
