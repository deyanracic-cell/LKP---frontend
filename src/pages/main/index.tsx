import { BannersContainer } from 'containers/main/banners'
import { LegitimacyContainer } from 'containers/main/legitimacy'
import { ServicesListContainer } from 'containers/services/servicesList'
import { ReportsListContainer } from 'containers/services/reportsList'
import { Col, Row } from 'antd'
import './styles.css'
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

                    <LegitimacyContainer />
                    <ReportsListContainer />
                    {/* ЮРИДИЧЕСКАЯ ЛЕГИТИМНОСТЬ */}
                </div>
                <Row justify="start">
                    <Col flex={'auto'}>
                        <ContainerHasAccess
                            service={Services.outsourcing}
                            component={OutsourcingInfoContainer}
                        />
                    </Col>
                    <Col flex={19}></Col>
                </Row>
            </div>
        </main>
    )
}
export default MainPage
