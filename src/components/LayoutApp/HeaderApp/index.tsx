import React from 'react'
import { ISupplierInfo } from 'types'
import LoginContainer from 'containers/login'
import logo from 'assets/images/logo.png'
import { HEAD_HEIGHT, SERVICE_LAYOUT_COLOR } from 'const/constants'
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
                <Col flex={1}>
                    <Row>
                        <Col flex={1}>
                            <LoginContainer />
                        </Col>
                    </Row>
                    <Row>
                        <Col flex={1}>
                            <div className="subtitle">{props.name}</div>
                        </Col>
                    </Row>
                </Col>

                <Col flex={50}>
                    <div className="logo">
                        <img src={logo} alt="logo" />
                    </div>
                </Col>
                <Col flex={'none'} style={{ margin: '7px -30px' }}>
                    <Row>
                        <Col flex={'none'}>
                            <div className="call-centre-title">
                                Горячая линия для поставщиков
                            </div>
                        </Col>
                    </Row>
                    <Row>
                        <Col flex={'none'}>
                            <div className="call-centre-phone">
                                8 800 123 66 88
                            </div>
                        </Col>
                    </Row>
                    <Row>
                        <Col flex={'none'}>
                            <div className="call-centre-phone">
                                8 800 123 88 99
                            </div>
                        </Col>
                    </Row>
                </Col>
            </Row>

            <div className="hr-line"></div>
        </Header>
    )
}
