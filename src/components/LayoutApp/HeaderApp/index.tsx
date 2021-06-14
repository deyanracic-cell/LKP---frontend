import React from 'react'
import { Layout, Row, Col } from 'antd'
import { ISupplierInfo } from 'types'
import LoginContainer from 'containers/login'
import logo from 'assets/images/logo.png'
// import MenuContainer from 'containers/layout/menu'
import './styles.css'

const { Header } = Layout

export const HeaderApp: React.FC<ISupplierInfo> = (props: ISupplierInfo) => {
    return (
        <Header className="header" title={'Личный кабинет поставщика'}>
            <Row>
                <Col flex="none">
                    <LoginContainer />
                </Col>

                <Col flex="none">
                    <div className="subtitle">{props.name}</div>
                </Col>
                <Col flex={10}>
                    <div className="logo">
                        <img src={logo} alt="logo" />
                    </div>
                </Col>
                {/* <Col flex={2}>
                    <MenuContainer />
                </Col> */}
            </Row>
        </Header>
    )
}
