import { BannersContainer } from 'containers/main/banners'
import { LegitimacyContainer } from 'containers/main/legitimacy'
import { PenaltyInfoContainer } from 'containers/services/undersupply/penaltyInfo'
import { ServicesListContainer } from 'containers/services/servicesList'
import { ReportsListContainer } from 'containers/services/reportsList'
import { Col, Row } from 'antd'
import './styles.css'
import { ScheduleApplicationsInfoContainer } from 'containers/services/scheduleDelivery/applicationsInfo'
import { RegisterInfoContainer } from 'containers/services/invoice/registerInfo'
import { Services } from 'base/router'
import { ContainerHasAccess } from 'containers/main/hasAccess'
import { OutsourcingInfoContainer } from 'containers/services/outsourcing/outsourcingInfo'
import { MainGreetingContainer } from 'containers/main/mainGreetings'
import { MainMessagesContainer } from 'containers/main/mainMessages'

const MainPage=()=> {
    return (
        <main className="MainPage">
            <div className="MainPage__container">
                <MainGreetingContainer />
                <div className="MainPage__grid">
                    <BannersContainer />
                    <div className="MainPage__flex">
                        <ServicesListContainer />
                        <MainMessagesContainer />
                    </div>

                    <ReportsListContainer />
                    <LegitimacyContainer />
                    {/* ЮРИДИЧЕСКАЯ ЛЕГИТИМНОСТЬ */}
                </div>
                {/* <Row justify="start" gutter={[0, 16]}>
                    <Col flex="1 0 760px" style={{ width: '200px' }}>
                        <BannersContainer />
                    </Col>
                    <Col flex="1 0 400px" style={{ maxWidth: '420px' }}>
                        <ServicesListContainer />
                    </Col>
                    <Col flex="1 0 380px" style={{ maxWidth: '380px' }}>
                        <ReportsListContainer />
                    </Col>
                    <Col flex={0} style={{ maxWidth: '400px' }}>
                        <LegitimacyContainer />
                    </Col>
                </Row> */}
                {/* <Row justify="start">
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
                    <Col flex={'auto'}>
                        <ContainerHasAccess
                            service={Services.outsourcing}
                            component={OutsourcingInfoContainer}
                        />
                    </Col>
                    <Col flex={19}></Col>
                </Row> */}
            </div>
        </main>
    )
}
export default MainPage
