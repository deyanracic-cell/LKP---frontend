import { createElement, FC, FunctionComponent, SVGProps } from 'react';
import { NavLink } from 'react-router-dom';

import { Menu } from 'antd';
import { IMenu } from 'types';

import './styles.css';

const ServicesMenu: FC<IMenu> = ({ menuItems, pathname, menuFold }) => {
    return (
        <div className="Services-menu">
            <div className="Services-menu__container">
                <div className="Services-menu__gradient_top" />
                <Menu
                    className="Services-menu__menu"
                    items={menuItems.map(
                        ({ key, link, title, icon, isNewTab, hasSeveralTitles }) => {
                            const isMultiple =
                                hasSeveralTitles && Array.isArray(title) && Array.isArray(icon);

                            const label = (
                                <NavLink
                                    to={link}
                                    {...(isNewTab
                                        ? { target: '_blank', rel: 'noopener noreferrer' }
                                        : {})}
                                    className={({ isActive }) =>
                                        isActive
                                            ? `${pathname} Services-menu__link Services-menu__link_active`
                                            : `${link} Services-menu__link Services-menu_not-active`
                                    }
                                >
                                    {isMultiple ? (
                                        <div className="Services-menu__multiple_wrapper">
                                            {title.map((el, idx) => {
                                                const IconComp = Array.isArray(icon)
                                                    ? icon[idx]
                                                    : icon;

                                                return (
                                                    <div
                                                        key={`services-menu-item-${key}`}
                                                        className="Services-menu__multiple_element"
                                                    >
                                                        {IconComp && (
                                                            <div className="Services-menu__container-icon">
                                                                {createElement(IconComp, {
                                                                    className:
                                                                        'Services-menu__icon iconMenuAnt',
                                                                })}
                                                            </div>
                                                        )}
                                                        <p
                                                            className={`Services-menu__text ${
                                                                menuFold
                                                                    ? 'Services-menu__text_opacity'
                                                                    : ''
                                                            }`}
                                                        >
                                                            {el}
                                                        </p>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    ) : (
                                        <>
                                            <div className="Services-menu__container-icon">
                                                {createElement(
                                                    icon as FunctionComponent<
                                                        SVGProps<SVGSVGElement> & { title?: string }
                                                    >,
                                                    {
                                                        className:
                                                            'Services-menu__icon iconMenuAnt',
                                                    },
                                                )}
                                            </div>
                                            <p
                                                className={`Services-menu__text ${
                                                    menuFold ? 'Services-menu__text_opacity' : ''
                                                }`}
                                            >
                                                {title as string}
                                            </p>
                                        </>
                                    )}
                                </NavLink>
                            );

                            return {
                                key,
                                label,
                                title: Array.isArray(title) ? title.join(', ') : title,
                            };
                        },
                    )}
                />
                <div className="Services-menu__gradient_bottom" />
            </div>
        </div>
    );
};

export default ServicesMenu;
