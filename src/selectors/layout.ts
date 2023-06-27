import { IRootState } from "redux/reducers/state";
import { IMenu, IMenuItem, ISupplier, IUser, MenuKeys } from "types";
import { createSelector } from "reselect";
import { HomeOutlined } from "@ant-design/icons";
import { authorizedServices, Services } from "base/router";

const selectRoles = (state: IRootState) => state.user.roles;
export const selectMenuFoldState = (state: IRootState) => state.app.MenuFold;

export const menuItems = (roles: string[]): IMenuItem[] => {
  const menu = [];
  let authServices = authorizedServices(roles);
  menu.push({
    key: "main",
    link: "/",
    title: "ГЛАВНАЯ",
    icon: HomeOutlined,
    itAntIcon: true
  });
  if (authServices.has(Services.supplierUndersupply))
    menu.push({
      key: MenuKeys.SupplierUndersupply,
      link: authServices.get(Services.supplierUndersupply).path,
      title: authServices.get(Services.supplierUndersupply).title.toUpperCase(),
      icon: authServices.get(Services.supplierUndersupply).icon_mini,
      itAntIcon: authServices.get(Services.supplierUndersupply).itAntIcon,
    });
  if (authServices.has(Services.scheduleDelivery))
    menu.push({
      key: MenuKeys.ScheduleDelivery,
      link: authServices.get(Services.scheduleDelivery).path,
      title: authServices.get(Services.scheduleDelivery).title.toUpperCase(),
      icon: authServices.get(Services.scheduleDelivery).icon_mini,
      itAntIcon: authServices.get(Services.scheduleDelivery).itAntIcon,
    });
  if (authServices.has(Services.invoice))
    menu.push({
      key: MenuKeys.Invoice,
      link: authServices.get(Services.invoice).path,
      title: authServices.get(Services.invoice).title.toUpperCase(),
      icon: authServices.get(Services.invoice).icon_mini,
      itAntIcon: authServices.get(Services.invoice).itAntIcon,
    });
  if (authServices.has(Services.priceChange))
    menu.push({
      key: MenuKeys.PriceChange,
      link: authServices.get(Services.priceChange).path,
      title: authServices.get(Services.priceChange).title.toUpperCase(),
      icon: authServices.get(Services.priceChange).icon_mini,
      itAntIcon: authServices.get(Services.priceChange).itAntIcon,
    });
  if (authServices.has(Services.outsourcing))
    menu.push({
      key: MenuKeys.Outsourcing,
      link: authServices.get(Services.outsourcing).path,
      title: authServices.get(Services.outsourcing).title.toUpperCase(),
      icon: authServices.get(Services.outsourcing).icon_mini,
      itAntIcon: authServices.get(Services.outsourcing).itAntIcon,
    });

  return menu;
};

//Жесткая залепа для проверки функционала. Необходимо реализовать соответствие с типами
const selectMenu = (
  pathname: string,
  roles: string[],
  menuFold: boolean
): IMenu => {
  const _menu = menuItems(roles);
  let authServices = authorizedServices(roles);

  if (pathname === "/")
    return {
      selectedKeys: MenuKeys.Main,
      menuItems: _menu,
      menuFold: menuFold,
      pathname: pathname,
    };

  if (
    authServices.has(Services.supplierUndersupply) &&
    pathname === authServices.get(Services.supplierUndersupply).path
  )
    return {
      selectedKeys: MenuKeys.SupplierUndersupply,
      menuItems: _menu,
      menuFold: menuFold,
      pathname: pathname,
    };

  if (
    authServices.has(Services.scheduleDelivery) &&
    pathname === authServices.get(Services.scheduleDelivery).path
  )
    return {
      selectedKeys: MenuKeys.ScheduleDelivery,
      menuItems: _menu,
      menuFold: menuFold,
      pathname: pathname,
    };

  if (
    authServices.has(Services.invoice) &&
    pathname === authServices.get(Services.invoice).path
  )
    return {
      selectedKeys: MenuKeys.Invoice,
      menuItems: _menu,
      menuFold: menuFold,
      pathname: pathname,
    };

  if (
    authServices.has(Services.priceChange) &&
    pathname === authServices.get(Services.priceChange).path
  )
    return {
      selectedKeys: MenuKeys.PriceChange,
      menuItems: _menu,
      menuFold: menuFold,
      pathname: pathname,
    };

    if (
      authServices.has(Services.outsourcing) &&
      pathname === authServices.get(Services.outsourcing).path
    )
      return {
        selectedKeys: MenuKeys.Outsourcing,
        menuItems: _menu,
        menuFold: menuFold,
        pathname: pathname,
      };

  return {
    selectedKeys: MenuKeys.SupplierTasks,
    menuItems: _menu,
    menuFold: menuFold,
    pathname: pathname,
  };
};

export const menuSelector = (location: string) =>
  createSelector([selectRoles, selectMenuFoldState], (roles, menuFold) =>
    selectMenu(location, roles, menuFold)
  );
export const selectUserState = (state: IRootState) => state.user;
export const selectSupplierState = (state: IRootState) =>
  state.user.currentSupplier;

export const selectRootrState = (state: IRootState) => state;

export const selectSupplierWithIdState = (
  state: IUser,
  id: string
): ISupplier => {
  const supplier = state.suppliers.find((supplier) => supplier.id === id);
  return supplier ? supplier : state.currentSupplier;
};
