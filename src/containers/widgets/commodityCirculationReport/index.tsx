import { useSelector } from 'react-redux';

import { authorizedServices, Services } from 'base/router';
import { IRootState } from 'redux/reducers/state';

import { TurnoverReportContainer } from './turnoverReport';

export const CommodityCirculationReportContainer = () => {
    const userRoles = useSelector((state: IRootState) => {
        return state.user.roles;
    });
    const authServices = authorizedServices(userRoles);

    // если хотя бы к одному сервису есть доступ(кроме аутсорса), то рисуем виджет
    const isAccesServices =
        authServices.has(Services.supplierUndersupply) ||
        authServices.has(Services.scheduleDelivery) ||
        authServices.has(Services.invoice) ||
        authServices.has(Services.priceChange);

    return (
        // eslint-disable-next-line react/jsx-no-useless-fragment
        <>{isAccesServices && <TurnoverReportContainer />}</>
    );
};
