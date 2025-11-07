import { createElement, FC } from 'react';
import { NavLink } from 'react-router-dom';

import { Menu } from 'antd';
import { IMenu } from 'types';

import './styles.css';

export const ServicesMenu: FC<IMenu> = ({ menuItems, pathname, menuFold }) => {
    return (
        <div className="Services-menu">
            <div className="Services-menu__container">
                <div className="Services-menu__gradient_top" />
                <Menu
                    className="Services-menu__menu"
                    items={menuItems.map(({ key, link, title, icon, isNewTab }) => {
                        return {
                            label: (
                                <NavLink
                                    to={link}
                                    {...(isNewTab
                                        ? {
                                              target: '_blank',
                                              rel: 'noopener noreferrer',
                                          }
                                        : {})}
                                    className={({ isActive }) => {
                                        return isActive
                                            ? `${pathname} Services-menu__link Services-menu__link_active`
                                            : `${link} Services-menu__link Services-menu_not-active`;
                                    }}
                                >
                                    <div className="Services-menu__container-icon">
                                        {createElement(icon, {
                                            className: 'Services-menu__icon iconMenuAnt',
                                        })}
                                    </div>
                                    <p
                                        className={`Services-menu__text ${menuFold ? 'Services-menu__text_opacity' : ''}`}
                                    >
                                        {title}
                                    </p>
                                </NavLink>
                            ),
                            key,
                            title,
                        };
                    })}
                />
            </div>
        </div>
    );
};
