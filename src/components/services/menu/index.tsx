import { createElement, FC, FunctionComponent, MouseEvent, SVGProps, useState } from 'react';
import { NavLink } from 'react-router-dom';

import { Menu } from 'antd';
import { IMenu, MenuKeys } from 'types';

import RedirectToOneCModal from './modal/RedirectToOneCModal';

import './styles.css';

const ONE_C_LINK_KEY = MenuKeys.NomenclatureAndAssortment;

const ServicesMenu: FC<IMenu> = ({ menuItems, menuFold }) => {
    const [isRedirectModalVisible, setIsRedirectModalVisible] = useState(false);

    const handleMenuItemClick = (key: string, event?: MouseEvent<HTMLAnchorElement>) => {
        if (key === ONE_C_LINK_KEY) {
            event?.preventDefault();
            event?.stopPropagation();
            setIsRedirectModalVisible(true);
        }
    };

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
                                    onClick={(event) => handleMenuItemClick(key as string, event)}
                                    className={({ isActive }) => {
                                        const shouldBeActive = key !== ONE_C_LINK_KEY && isActive;

                                        return shouldBeActive
                                            ? 'Services-menu__link Services-menu__link_active'
                                            : 'Services-menu__link Services-menu_not-active';
                                    }}
                                >
                                    {isMultiple ? (
                                        <div className="Services-menu__multiple_wrapper">
                                            {title.map((el, idx) => {
                                                const IconComp = Array.isArray(icon)
                                                    ? icon[idx]
                                                    : icon;

                                                return (
                                                    <div
                                                        key={`services-menu-item-${key}-${el}`}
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
            </div>
            <RedirectToOneCModal
                isOpen={isRedirectModalVisible}
                closeModal={() => setIsRedirectModalVisible(false)}
            />
        </div>
    );
};

export default ServicesMenu;
