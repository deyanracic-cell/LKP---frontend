import { BannersContainer } from 'containers/main/banners'
import { LegitimacyContainer } from 'containers/main/legitimacy'
import PenaltyInfoContainer from 'containers/services/undersupply/penaltyInfo'
import ServicesListContainer from 'containers/services/servicesList'
import ReportsListContainer from 'containers/services/reportsList'
import { Col, Row } from 'antd'
import { MARGIN_MAIN } from 'const/constants'
import './styles.css'
import ScheduleApplicationsInfoContainer from 'containers/services/scheduleDelivery/applicationsInfo'
import { RegisterInfoContainer } from 'containers/services/invoice/registerInfo'
import { Services } from 'base/router'
import ContainerHasAccess from 'containers/main/hasAccess'

export default function MainPage() {
    return (
        <div style={{ margin: MARGIN_MAIN }}>
            <Row justify="space-around" gutter={[0, 16]}>
                <Col flex={6}>
                    <BannersContainer />
                </Col>
                <Col flex={4}>
                    <LegitimacyContainer />
                </Col>
                <Col flex={4}>
                    <ServicesListContainer />
                </Col>
                <Col flex={4}>
                    <ReportsListContainer />
                </Col>
            </Row>
            <Row justify="start">
                {/* <Col span={20}>
                    <MainInfoContainer />
                </Col> */}
                <Col flex={'auto'}>
                    <ContainerHasAccess
                        service={Services.penaltyregistry}
                        component={PenaltyInfoContainer}
                    />
                </Col>
                <Col flex={'auto'}>
                    <ContainerHasAccess
                        service={Services.scheduleDelivery}
                        component={ScheduleApplicationsInfoContainer}
                    />
                </Col>
                <Col flex={'auto'}>
                    <ContainerHasAccess
                        service={Services.invoice}
                        component={RegisterInfoContainer}
                    />
                </Col>
                <Col flex={20}></Col>
            </Row>
        </div>
    )
}
