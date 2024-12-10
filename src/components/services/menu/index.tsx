import React from "react";
import { Menu } from "antd";
import { NavLink } from "react-router-dom";
import { IMenu, MenuKeys } from "types";
import "./styles.css";
import { BACKGROUND_SECOND_COLOR } from "const/constants";
import { FooterTechnicalSupport } from "components/LayoutApp/footerTechnicalSupport";

export const ServicesMenu: React.FC<IMenu> = (props: IMenu) => {
  const menuItems = props.menuItems;
  const locationPath = props.pathname;
  
  return (
    <div className="services-menu">
        <div className="hr-line"></div>
        <Menu
            style={{ backgroundColor: BACKGROUND_SECOND_COLOR }}
            selectedKeys={[props.selectedKeys]}
            mode="inline"
            theme="light"
            items={menuItems.map(
                ({ key, link, title, icon, itAntIcon }) => ({
                    label: (
                        <NavLink
                            to={link}
                            className={({ isActive }) =>
                                isActive
                                    ? `${locationPath} services-menu_active`
                                    : `${link} services-menu_not-active`
                            }
                        >
                            {title[0] + title.slice(1).toLowerCase()}
                            {/* {locationPath === link ? (
                        <i className="ant-menu-submenu-arrow"></i>
                    ) : (
                        ''
                    )} */}
                        </NavLink>
                    ),
                    key: key,
                    icon: React.createElement(icon, {
                        className: itAntIcon
                            ? 'iconMenu iconMenuAnt'
                            : 'iconMenu',
                    }),
                })
            )}
        />
    </div>
  )
};
