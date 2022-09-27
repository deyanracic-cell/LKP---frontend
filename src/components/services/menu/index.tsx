import React from "react";
import { Menu } from "antd";
import { NavLink } from "react-router-dom";
import { IMenu } from "types";
import "./styles.css";
import { newApi } from "services";

export const ServicesMenu: React.FC<IMenu> = (props: IMenu) => {
  const menuItems = props.menuItems;
  const locationPath = props.pathname;
  
  // const { data, error, isLoading } = newApi.endpoints.getSegments.useQuery('')
  return (
    <div className="services-menu">
      <div className="hr-line"></div>
      {/* {error ? (
        <>Oh no, there was an error</>
      ) : isLoading ? (
        <>Loading...</>
      ) : data ? (
        <>
          <h3>{data.data.map(i=> i.value)}</h3>
        </>
      ) : null} */}
      <Menu
        selectedKeys={[props.selectedKeys]}
        mode="inline"
        theme="light"
        items={menuItems.map(({ key, link, title, icon }) => ({
          label: (
            <NavLink
              to={link}
              className={({ isActive }) => (isActive ? locationPath : link)}
            >
              {title}
              {locationPath === link ? (
                <i className="ant-menu-submenu-arrow"></i>
              ) : (
                ""
              )}
            </NavLink>
          ),
          key: key,
          icon: React.createElement(icon, {
            className: ["main", "schedule-delivery"].includes(key)
              ? "iconMenu iconMenuAnt"
              : "iconMenu",
          }),
        }))}
      />
    </div>
  );
};
