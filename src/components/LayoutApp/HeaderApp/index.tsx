import React from 'react'
import { Layout, Row, Col } from 'antd'
import { ISupplierInfo } from 'types'
import LoginContainer from 'containers/login'
import logo from 'assets/images/logo.png'
import './styles.css'
import { LEFT_MENU_WIDTH } from 'const/constants'

const { Header } = Layout

export const HeaderApp: React.FC<ISupplierInfo> = (props: ISupplierInfo) => {
    return (
        <Header className="header" title={'Личный кабинет поставщика'}>
            <Row>
                <Col flex={LEFT_MENU_WIDTH}>
                    <LoginContainer />
                    <div className="subtitle">{props.name}</div>
                </Col>

                <Col flex={'none'}>
                    <div className="logo">
                        <img src={logo} alt="logo" />
                    </div>
                </Col>
                {/* <Col flex={2}>
                    <MenuContainer />
                </Col> */}
            </Row>
            <div className="hr-line"></div>
        </Header>
    )
}
