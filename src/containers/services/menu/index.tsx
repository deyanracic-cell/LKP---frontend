/* eslint-disable */

import React from "react"
import { shallowEqual, useSelector } from "react-redux"
import { menuSelector } from "selectors/layout"
import { ServicesMenu } from "components/services/menu"
import LoginContainer from "containers/login"
import { Layout } from "antd"
import { useLocation } from "react-router-dom"
import "./styles.css"
import { FooterTechnicalSupport } from "components/LayoutApp/footerTechnicalSupport"
import { IRootState } from "redux/reducers/state"

const { Sider } = Layout
export const MenuContainer: React.FC = () => {
    const location = useLocation()
    const menuState = useSelector(menuSelector(location.pathname), shallowEqual)
    const userCurrentSupplier = useSelector((state: IRootState) => {
        return state.user.currentSupplier?.value
    })
    return (
        <Sider
            trigger={null}
            collapsed={menuState.menuFold}
            collapsible
            width={`var(--LEFT_MENU_WIDTH)`}
            collapsedWidth={`var(--LEFT_MENU_COLLAPSED_WIDTH)`}
            className="MenuContainer"
        >
            <div>
                <LoginContainer />
                <div
                    className={`MenuContainer__hr-line ${menuState.menuFold ? "MenuContainer_menuFold" : ""}`}
                />
                <ServicesMenu {...menuState} />
            </div>
            <FooterTechnicalSupport
                menuFold={menuState.menuFold}
                userCurrentSupplier={userCurrentSupplier}
            />
        </Sider>
    )
}
