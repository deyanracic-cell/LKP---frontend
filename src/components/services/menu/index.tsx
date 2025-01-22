/* eslint-disable */

import React from "react"
import { Menu } from "antd"
import { NavLink } from "react-router-dom"
import { IMenu, MenuKeys } from "types"
import "./styles.css"
import { BACKGROUND_SECOND_COLOR } from "const/constants"
import { FooterTechnicalSupport } from "components/LayoutApp/footerTechnicalSupport"

export const ServicesMenu: React.FC<IMenu> = (props: IMenu) => {
    const menuItems = props.menuItems
    const locationPath = props.pathname
    return (
        <div className="Services-menu">
            <div
                className={`Services-menu__hr-line ${props.menuFold ? "Services-menu__hr-line_menuFold" : ""}`}
            />
            <Menu
                style={{ backgroundColor: BACKGROUND_SECOND_COLOR }}
                // selectedKeys={[props.selectedKeys]}
                //   mode="inline"
                //   theme="light"

                items={menuItems.map(
                    ({ key, link, title, icon, itAntIcon }) => ({
                        label: (
                            <NavLink
                                to={link}
                                className={({ isActive }) =>
                                    isActive
                                        ? `${locationPath} Services-menu__link Services-menu__link_active`
                                        : `${link} Services-menu__link Services-menu_not-active`
                                }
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
                                    {title[0] + title.slice(1).toLowerCase()}
                                </p>
                            </NavLink>
                        ),
                        key: key,
                        title: title[0] + title.slice(1).toLowerCase(),
                    })
                )}
            />
        </div>
    )
}
