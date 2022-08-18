import React from 'react'
import { ISupplierInfo } from 'types'
import logo from 'assets/images/logo.png'
import { Layout, Row, Col } from 'antd'
import { MARGIN_MAIN } from 'const/constants'
import './styles.css'

const { Header } = Layout

export const HeaderApp: React.FC<ISupplierInfo> = (props: ISupplierInfo) => {
    return (
        <Header
            className="header"
            title={'Личный кабинет поставщика'}
        >
            <Row>
                <Col flex={50}>
                    <div className="logo" style={{ margin: MARGIN_MAIN}}>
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
                                8 800 250 26 84
                            </div>
                        </Col>
                    </Row>
                    {/* <Row>
                        <Col flex={'none'}>
                            <div className="call-centre-phone">
                                8 800 123 88 99
                            </div>
                        </Col>
                    </Row> */}
                </Col>
            </Row>
        </Header>
    )
}
