/* eslint-disable */

import React from "react"
import { Menu } from "antd"
import { NavLink } from "react-router-dom"
import { IMenu } from "types"
import "./styles.css"

export const ServicesMenu: React.FC<IMenu> = (props: IMenu) => {
    const menuItems = props.menuItems
    const locationPath = props.pathname
    return (
        <div className="Services-menu">
            <div className="Services-menu__container">
                <div className="Services-menu__gradient_top" />
                <Menu
                    className="Services-menu__menu"
                    items={menuItems.map(
                        ({ key, link, title, icon, itAntIcon, isNewTab }) => {
                            return {
                                label: (
                                    <NavLink
                                        to={link}
                                        {...(isNewTab
                                            ? {
                                                  target: "_blank",
                                                  rel: "noopener noreferrer",
                                              }
                                            : {})}
                                        className={({ isActive }) => {
                                            return isActive
                                                ? `${locationPath} Services-menu__link Services-menu__link_active`
                                                : `${link} Services-menu__link Services-menu_not-active`
                                        }}
                                    >
                                        <div className="Services-menu__container-icon">
                                            {React.createElement(icon, {
                                                className:
                                                    "Services-menu__icon iconMenuAnt",
                                            })}
                                        </div>
                                        <p
                                            className={`Services-menu__text ${props.menuFold ? "Services-menu__text_opacity" : ""}`}
                                        >
                                            {title}
                                        </p>
                                    </NavLink>
                                ),
                                key,
                                title,
                            }
                        }
                    )}
                />
                <div className="Services-menu__gradient_bottom" />
            </div>
        </div>
    )
}
