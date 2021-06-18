import React from 'react'
import { ISupplierInfo } from 'types'
import LoginContainer from 'containers/login'
import logo from 'assets/images/logo.png'
import {
    HEAD_HEIGHT,
    LEFT_MENU_WIDTH,
    SERVICE_LAYOUT_COLOR,
} from 'const/constants'
import { Layout, Row, Col } from 'antd'
import './styles.css'

const { Header } = Layout

export const HeaderApp: React.FC<ISupplierInfo> = (props: ISupplierInfo) => {
    return (
        <Header
            className="header"
            title={'Личный кабинет поставщика'}
            style={{ background: SERVICE_LAYOUT_COLOR, height: HEAD_HEIGHT }}
        >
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
            </Row>
            <div className="hr-line"></div>
        </Header>
    )
}
