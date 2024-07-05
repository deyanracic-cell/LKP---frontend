import React from 'react'
import logo from 'icons/logo.png'
import { Layout, Col, Row, Typography } from 'antd'
import './styles.css'
import { NavLink } from 'react-router-dom'

const { Footer } = Layout

const FooterApp: React.FC = () => {
    return (
        <Footer className="footer">
            <Row>
                <Col flex={12}>
                    <Row justify="space-around" style={{ marginTop: '-5px' }}>
                        <Col flex={1} className="upper-case">
                            Все права защищены.
                        </Col>
                    </Row>
                    <Row justify="space-around">
                        <Col flex={1} className="upper-case">
                            ООО "ДВ Невада", 2022 г
                        </Col>
                    </Row>
                </Col>
                <Col flex={8}>
                    <NavLink className="footer-link" to="/confidentiality">
                        Соглашение о конфиденциальности
                    </NavLink>
                </Col>
                <Col flex={8}>
                    <NavLink
                        className="footer-link"
                        title="Коммерческая тайна"
                        to={'/commercialSecret'}
                    >
                        Коммерческая тайна
                    </NavLink>
                </Col>

                <Col flex={8}>
                    <NavLink className="footer-link" to="/documentsSupplier">
                        Документы для контрагента
                    </NavLink>
                </Col>

                <Col flex={'none'} className="logo">
                    <img src={logo} alt="logo" />
                </Col>
            </Row>
        </Footer>
    )
}

export default FooterApp
