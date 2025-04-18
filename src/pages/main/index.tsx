/* eslint-disable */

import { BannersContainer } from "containers/main/banners"
import { LegitimacyContainer } from "containers/main/legitimacy"
import { ServicesListContainer } from "containers/services/servicesList"
import { ReportsListContainer } from "containers/services/reportsList"
import "./styles.css"
import { MainGreetingContainer } from "containers/main/mainGreetings"
import { MainMessagesContainer } from "containers/main/mainMessages"
import { shallowEqual, useSelector } from "react-redux"
import { IRootState } from "redux/reducers/state"
import { CommodityCirculationReportContainer } from "containers/widgets/commodityCirculationReport"
import { PlanFactDivergenceComponent } from "components/widgets/planFactDivergence"
import { useLocation } from "react-router-dom"
import { menuSelector } from "selectors"

const MainPage = () => {
    const userCurrentSupplier = useSelector(
        (state: IRootState) => state.user.currentSupplier?.value
    )
    const location = useLocation()
    const menuState = useSelector(menuSelector(location.pathname), shallowEqual)
    return (
        <main
            className={`MainPage ${userCurrentSupplier ? "" : "MainPage_vh"}`}
        >
            <div className="MainPage__container">
                {userCurrentSupplier ? (
                    <>
                        <MainGreetingContainer />
                        <div
                            className={`MainPage__grid ${menuState.menuFold ? "MainPage__grid_menuFold" : ""}`}
                        >
                            <BannersContainer />
                            <div className="MainPage__flex">
                                <p className="MainPage__servicesTitle">
                                    Ознакомьтесь со статистикой за последний
                                    месяц
                                </p>
                                <ServicesListContainer />
                                <MainMessagesContainer />
                            </div>
                            <CommodityCirculationReportContainer />
                            <LegitimacyContainer />
                            <ReportsListContainer />
                            <PlanFactDivergenceComponent />
                            {/* ЮРИДИЧЕСКАЯ ЛЕГИТИМНОСТЬ */}
                        </div>
                    </>
                ) : (
                    <BannersContainer />
                )}
            </div>
        </main>
    )
}
export default MainPage
