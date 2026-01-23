import { useEffect, useState } from 'react';
import { shallowEqual, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';

import { authorizedServices, Services } from 'base/router';
import { EducationalMaterialsComponent } from 'components/main/educationalMaterials';
import { BaseButton } from 'components/ui/BaseButton/BaseButton';
import { TitlePage } from 'components/ui/titlePage/titlePage';
import { PlanFactDivergenceComponent } from 'components/widgets/planFactDivergence';
import { PlanFactYearDivergenceComponent } from 'components/widgets/planFactYearDivergence';
import { MANUAL_LOGOUT_STORAGE_KEY } from 'const/constants';
import { IRootState } from 'redux/reducers/state';
import { menuSelector } from 'selectors';

import { BannersContainer } from 'containers/main/banners';
import { LegitimacyContainer } from 'containers/main/legitimacy';
import { MainGreetingContainer } from 'containers/main/mainGreetings';
import { MainMessagesContainer } from 'containers/main/mainMessages';
import { ReportsListContainer } from 'containers/services/reportsList';
import { ServicesListContainer } from 'containers/services/servicesList';
import { CommodityCirculationReportContainer } from 'containers/widgets/commodityCirculationReport';

import './styles.css';

const MainPage = () => {
    const [isManualLogout, setIsManualLogout] = useState(false);
    const { roles, currentSupplier } = useSelector((state: IRootState) => state.user);
    const accessToken = useSelector((state: IRootState) => state.auth.accessToken);
    const userCurrentSupplier = currentSupplier?.value || '';
    const location = useLocation();
    const navigate = useNavigate();
    const menuState = useSelector(menuSelector(location.pathname), shallowEqual);
    const authServices = authorizedServices(roles);
    const isOutsource = authServices.has(Services.outsourcing);

    useEffect(() => {
        if (userCurrentSupplier) {
            if (isManualLogout) {
                setIsManualLogout(false);
            }
            return;
        }

        if (isManualLogout) {
            return;
        }

        const storage = typeof window !== 'undefined' ? window.localStorage : null;
        const hasManualLogoutFlag = storage?.getItem(MANUAL_LOGOUT_STORAGE_KEY);

        if (hasManualLogoutFlag) {
            setIsManualLogout(true);
            storage?.removeItem(MANUAL_LOGOUT_STORAGE_KEY);
        }
    }, [accessToken, isManualLogout, userCurrentSupplier]);

    return (
        <main className={`MainPage ${userCurrentSupplier ? '' : 'MainPage_vh'}`}>
            <div className="MainPage__container">
                {userCurrentSupplier && !isOutsource && (
                    <>
                        <MainGreetingContainer />
                        <div
                            className={`MainPage__grid ${menuState.menuFold ? 'MainPage__grid_menuFold' : ''}`}
                        >
                            <BannersContainer />
                            <div className="MainPage__flex">
                                <p className="MainPage__servicesTitle">
                                    Ознакомьтесь со статистикой за последний месяц
                                </p>
                                <ServicesListContainer />
                                <MainMessagesContainer />
                            </div>
                            <CommodityCirculationReportContainer />
                            <LegitimacyContainer />
                            <ReportsListContainer />
                        </div>
                    </>
                )}
                {userCurrentSupplier && isOutsource && (
                    <>
                        <div className="MainGreetingsComponent">
                            <TitlePage title="Добро пожаловать в сервис аутсорсинга!" />
                        </div>
                        <div
                            className={`MainPage__grid ${menuState.menuFold ? 'MainPage__grid_menuFold' : ''}`}
                        >
                            <BannersContainer />
                            <EducationalMaterialsComponent />
                            <PlanFactDivergenceComponent />
                            <PlanFactYearDivergenceComponent />
                        </div>
                    </>
                )}
                {!userCurrentSupplier && isManualLogout && (
                    <section className="MainPage__manualLogout-wrapper">
                        <div className="MainPage__manualLogout">
                            <div className="MainPage__logo-wrapper">
                                <div className="MainPage__logo" />
                            </div>
                            <div className="MainPage__manualLogout-content">
                                <h3 className="MainPage__manualLogout-title">До новых встреч!</h3>
                                <BaseButton
                                    className="MainPage__manualLogout-button"
                                    text="Войти заново"
                                    type="button"
                                    onClick={() => navigate('/login')}
                                />
                            </div>
                        </div>
                    </section>
                )}
                {!userCurrentSupplier && !isManualLogout && <BannersContainer />}
            </div>
        </main>
    );
};
export default MainPage;
