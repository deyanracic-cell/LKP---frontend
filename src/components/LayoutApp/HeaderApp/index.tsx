import React from 'react'
import { ISupplierInfo } from 'types'
import logo from 'assets/images/logo.png'
import { ReactComponent as RobotIcon } from 'icons/robot.svg'
import { Layout, Row, Col } from 'antd'
import { MARGIN_MAIN } from 'const/constants'
import Link from 'antd/es/typography/Link'
import './styles.css'
import Link from 'antd/es/typography/Link'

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
                                Техподдержка для поставщиков
                            </div>
                        </Col>
                    </Row>
                    <Row>
                        <Col flex={'none'}>
                            <div className="call-centre-phone">
                               
                                <div style={{marginRight: '30px', marginBottom: '-22px'}}>
                                <Link className="call-centre-phone"
                                     href="https://t.me/Nevada_LKP_bot"
                                >
                                    @Nevada_LKP_bot
                                </Link>
                                </div>
                                
                                <RobotIcon />
                                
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
