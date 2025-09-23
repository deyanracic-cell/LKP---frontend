import React from 'react';
import { shallowEqual, useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';

import { Layout } from 'antd';
import { FooterTechnicalSupport } from 'components/LayoutApp/footerTechnicalSupport';
import ServicesMenu from 'components/services/menu';
import { menuSelector } from 'selectors/layout';

import LoginContainer from 'containers/login';

import './styles.css';

const { Sider } = Layout;

export const MenuContainer = () => {
    const location = useLocation();
    const menuState = useSelector(menuSelector(location.pathname), shallowEqual);

    return (
        <Sider
            trigger={null}
            collapsed={menuState.menuFold}
            collapsible
            width="var(--LEFT_MENU_WIDTH)"
            collapsedWidth="var(--LEFT_MENU_COLLAPSED_WIDTH)"
            className="MenuContainer"
        >
            <div>
                <LoginContainer />
                <div
                    className={`MenuContainer__hr-line ${menuState.menuFold ? 'MenuContainer_menuFold' : ''}`}
                />
                <ServicesMenu {...menuState} />
            </div>
            <FooterTechnicalSupport menuFold={menuState.menuFold} />
        </Sider>
    );
};
