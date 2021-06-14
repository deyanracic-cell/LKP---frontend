import { MainInfoContainer } from 'containers/main/info'
import { BannersContainer } from 'containers/main/banners'
import PenaltyInfoContainer from 'containers/services/undersupply/penaltyInfo'
import ServicesListContainer from 'containers/services/servicesList'
import ReportsListContainer from 'containers/services/reportsList'
import { Col, Row } from 'antd'
import './styles.css'
// import { MenuContainer } from 'containers/services/menu'
import { Fragment } from 'react'

export default function MainPage() {
    return (
        <div style={{ marginLeft: '35px' }}>
            <Row justify="center" gutter={[0, 16]}>
                <Col flex={6} style={{}}>
                    <BannersContainer />
                </Col>
                <Col style={{}} flex={6}>
                    <ServicesListContainer />
                </Col>
                <Col flex={6} style={{}}>
                    <ReportsListContainer />
                </Col>
            </Row>
            <Row justify="space-between">
                <Col span={24}>
                    <MainInfoContainer />
                </Col>
                <PenaltyInfoContainer />
            </Row>
            <Row>
                <Col xs={{ span: 5, offset: 1 }} lg={{ span: 6, offset: 2 }}>
                    Col
                </Col>
                <Col xs={{ span: 11, offset: 1 }} lg={{ span: 6, offset: 2 }}>
                    Col
                </Col>
                <Col xs={{ span: 5, offset: 1 }} lg={{ span: 6, offset: 2 }}>
                    Col
                </Col>
            </Row>
            ,
        </div>
    )
}
