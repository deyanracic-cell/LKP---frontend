import { BannersContainer } from 'containers/main/banners'
import { LegitimacyContainer } from 'containers/main/legitimacy'
import { ServicesListContainer } from 'containers/services/servicesList'
import { ReportsListContainer } from 'containers/services/reportsList'
import './styles.css'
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
            </div>
        </main>
    )
}
export default MainPage
