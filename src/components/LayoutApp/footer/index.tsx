import React from 'react'
import logo from 'icons/logo.png'
import { Layout, Col, Row, Typography } from 'antd'
import './styles.css'

const { Footer } = Layout
const { Link } = Typography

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
                    <Link className="footer-link" href="/confidentiality">
                        Соглашение о конфиденциальности
                    </Link>
                </Col>
                <Col flex={8}>
                    <Link className="footer-link" href="/commercialSecret">
                        Коммерческая тайна
                    </Link>
                </Col>

                <Col flex={8}>
                    <Link className="footer-link" href="/documentsSupplier">
                        Документы для контрагента
                    </Link>
                </Col>
                <Col flex={'none'} className="logo">
                    <img src={logo} alt="logo" />
                </Col>
            </Row>
        </Footer>
    )
}

export default FooterApp
