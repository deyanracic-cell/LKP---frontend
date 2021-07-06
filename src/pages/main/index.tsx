import React from 'react'
import { MainInfoContainer } from 'containers/main/info'
import { BannersContainer } from 'containers/main/banners'
import PenaltyInfoContainer from 'containers/services/undersupply/penaltyInfo'
import ServicesListContainer from 'containers/services/servicesList'
import ReportsListContainer from 'containers/services/reportsList'
import { Col, Row } from 'antd'
import { MARGIN_MAIN } from 'const/constants'
import './styles.css'
// import { MenuContainer } from 'containers/services/menu'
import { Fragment } from 'react'

export default function MainPage() {
    return (
        <div style={{ margin: MARGIN_MAIN}}>
            <Row justify="space-around" gutter={[0, 16]}>
                <Col flex={6}>
                    <BannersContainer />
                </Col>
                <Col flex={6}>
                    <ServicesListContainer />
                </Col>
                <Col flex={6}>
                    <ReportsListContainer />
                </Col>
            </Row>
            <Row justify="space-between">
                <Col span={24}>
                    <MainInfoContainer />
                </Col>
                <PenaltyInfoContainer />
            </Row>
        </div>
    )
}
