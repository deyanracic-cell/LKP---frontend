/* eslint-disable */

import { BannersContainer } from "containers/main/banners"
import { LegitimacyContainer } from "containers/main/legitimacy"
import { ServicesListContainer } from "containers/services/servicesList"
import { ReportsListContainer } from "containers/services/reportsList"
import "./styles.css"
import { MainGreetingContainer } from "containers/main/mainGreetings"
import { MainMessagesContainer } from "containers/main/mainMessages"
import { useSelector } from "react-redux"
import { IRootState } from "redux/reducers/state"
import { CommodityCirculationContainer } from "containers/services/commodityCirculation"

const MainPage = () => {
    const userCurrentSupplier = useSelector(
        (state: IRootState) => state.user.currentSupplier?.value
    )

    return (
        <main
            className={`MainPage ${userCurrentSupplier ? "" : "MainPage_vh"}`}
        >
            <div className="MainPage__container">
                {userCurrentSupplier ? (
                    <>
                        <MainGreetingContainer />
                        <div className="MainPage__grid">
                            <BannersContainer />
                            <div className="MainPage__flex">
                                <p className="MainPage__servicesTitle">
                                    Ознакомьтесь со статистикой за последний
                                    месяц
                                </p>
                                <ServicesListContainer />
                                <MainMessagesContainer />
                            </div>
                            <CommodityCirculationContainer />
                            <LegitimacyContainer />
                            <ReportsListContainer />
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
