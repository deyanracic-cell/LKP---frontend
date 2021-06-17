import React from 'react'
import { Layout, Col, Row } from 'antd'
import MainRouter from 'routers/main'
import ServicesRouter from 'routers/services'
import { HeaderApp } from 'components/LayoutApp/HeaderApp'
import { selectUserState } from 'selectors/layout'
import { shallowEqual, useSelector } from 'react-redux'
import { Content, Footer } from 'antd/lib/layout/layout'
import './styles.css'
import { MenuContainer } from 'containers/services/menu'
import logo from 'icons/logo.png'

const LayoutContainer: React.FC = () => {
    const userState = useSelector(selectUserState, shallowEqual)

    return (
        <Layout className="site-layout-content">
            <HeaderApp name={userState.current_supplier.value} />
            <Layout className="site-layout-content">
                <MenuContainer />
                <div className="vl"></div>
                <Content>
                    <MainRouter />
                    <ServicesRouter />
                </Content>
            </Layout>
            <Footer className="footer">
                <Row>
                    <Col flex={12}>
                        <Row justify="space-around">
                            <Col flex={1}>
                                <div className="upper-case">
                                    Все права защищены..
                                </div>
                            </Col>
                        </Row>
                        <Row justify="space-around">
                            <Col flex={1}>
                                <div className="upper-case">
                                    ООО “Невада-Восток”, 2021 г
                                </div>
                            </Col>
                        </Row>
                    </Col>
                    <Col flex={8}>
                        <div className="padding-bottom-5">
                            Соглашение о конфиденциальности
                        </div>
                    </Col>
                    <Col flex={8}>
                        <div className="padding-bottom-5">
                            Коммерческая тайна
                        </div>
                    </Col>

                    <Col flex={8}>
                        <div className="padding-bottom-5">
                            Документы для контрагента
                        </div>
                    </Col>
                    <Col flex={'none'}>
                        <div className="logo">
                            <img src={logo} alt="logo" />
                        </div>
                    </Col>
                </Row>
            </Footer>
        </Layout>
    )
}

export default LayoutContainer
