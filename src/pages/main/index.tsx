/* eslint-disable */

import { useLocation } from "react-router-dom"
import { shallowEqual, useSelector } from "react-redux"

import { menuSelector } from "selectors"
import { IRootState } from "redux/reducers/state"
import { BannersContainer } from "containers/main/banners"
import { LegitimacyContainer } from "containers/main/legitimacy"
import { ServicesListContainer } from "containers/services/servicesList"
import { ReportsListContainer } from "containers/services/reportsList"
import { MainGreetingContainer } from "containers/main/mainGreetings"
import { MainMessagesContainer } from "containers/main/mainMessages"
import { authorizedServices, Services } from "base/router"
import { CommodityCirculationReportContainer } from "containers/widgets/commodityCirculationReport"
import { PlanFactDivergenceComponent } from "components/widgets/planFactDivergence"
import { PlanFactYearDivergenceComponent } from "components/widgets/planFactYearDivergence"
import { EducationalMaterialsComponent } from "components/main/educationalMaterials"
import { TitlePage } from "components/ui/titlePage/titlePage"

import "./styles.css"

const MainPage = () => {
    const userRoles = useSelector((state: IRootState) => {
        return state.user.roles
    })
    const userCurrentSupplier = useSelector(
        (state: IRootState) => state.user.currentSupplier?.value
    )
    const location = useLocation()
    const menuState = useSelector(menuSelector(location.pathname), shallowEqual)
    const authServices = authorizedServices(userRoles)
    const isOutsource = authServices.has(Services.outsourcing)
    return (
        <main
            className={`MainPage ${userCurrentSupplier ? "" : "MainPage_vh"}`}
        >
            <div className="MainPage__container">
                {userCurrentSupplier && !isOutsource && (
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
                            {/* ЮРИДИЧЕСКАЯ ЛЕГИТИМНОСТЬ */}
                        </div>
                    </>
                )}
                {userCurrentSupplier && isOutsource && (
                    <>
                        <div className="MainGreetingsComponent">
                            <TitlePage title="Добро пожаловать в сервис аутсорсинга!" />
                        </div>
                        <div
                            className={`MainPage__grid ${menuState.menuFold ? "MainPage__grid_menuFold" : ""}`}
                        >
                            <BannersContainer />
                            <EducationalMaterialsComponent />
                            <PlanFactDivergenceComponent />
                            <PlanFactYearDivergenceComponent />
                        </div>
                    </>
                )}
                {!userCurrentSupplier && <BannersContainer />}
            </div>
        </main>
    )
}
export default MainPage
