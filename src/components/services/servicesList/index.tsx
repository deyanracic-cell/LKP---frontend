import { shallowEqual, useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';

import { Spin } from 'antd/lib';
import { invoiceApi } from 'api/invoice/api';
import { outsourcingApi } from 'api/outsourcing/api';
import { scheduleDeliveryApi } from 'api/scheduleDelivery/api';
import { undersupplyApi } from 'api/undersupply/api';
import { authorizedServices, Services } from 'base/router';
import { menuSelector } from 'selectors';

import { IRootState } from '../../../redux/reducers/state';
import { ServiceComponent } from './serviceComponent';

import './styles.css';

export const ServicesList = () => {
    const location = useLocation();
    const user = useSelector((state: IRootState) => state.user);
    const menuState = useSelector(menuSelector(location.pathname), shallowEqual);
    const authServices = authorizedServices(user.roles);

    const { data: penaltyInformationResponse, isFetching: penaltyInformationResponseLoading } =
        undersupplyApi.endpoints.getPenaltyInfo.useQuery(
            {
                supplierCode: user.currentSupplier.id,
            },
            { skip: !authServices.has(Services.supplierUndersupply) },
        );
    const { data: applicationsInfo, isFetching: applicationsInfoLoading } =
        scheduleDeliveryApi.endpoints.getApplicationsInfo.useQuery(user.currentSupplier.id, {
            skip: !authServices.has(Services.scheduleDelivery),
        });
    const { data: registerInfo, isFetching: registerInfoLoading } =
        invoiceApi.endpoints.getRegistersInfo.useQuery(user.currentSupplier.id, {
            skip: !authServices.has(Services.invoice),
        });
    const { data: outsourcingInfo } = outsourcingApi.endpoints.getOutsourcingInfo.useQuery(
        user.currentSupplier.id,
        {
            skip: !authServices.has(Services.outsourcing),
        },
    );

    return (
        <section className={`ServicesList ${menuState.menuFold ? 'ServicesList_menuFold' : ''}`}>
            <div className="ServicesList__container">
                {authServices.has(Services.supplierUndersupply) ? (
                    <Spin spinning={penaltyInformationResponseLoading}>
                        <ServiceComponent
                            title={authServices.get(Services.supplierUndersupply).title}
                            path={authServices.get(Services.supplierUndersupply).path}
                            headerText="Уровень сервиса чистый"
                            headerTextRes={
                                penaltyInformationResponse?.data.pureServiceLevel
                                    ? penaltyInformationResponse?.data.pureServiceLevel
                                    : '--'
                            }
                            mainTextOne="Недопоставка товара на сумму"
                            mainTextOneRes={
                                penaltyInformationResponse?.data.undersupplyAmount
                                    ? penaltyInformationResponse?.data.undersupplyAmount
                                    : '--'
                            }
                            mainTextTwo="Штраф за недопоставку"
                            mainTextTwoRes={
                                penaltyInformationResponse?.data.fineAmount
                                    ? penaltyInformationResponse?.data.fineAmount
                                    : '--'
                            }
                        />
                    </Spin>
                ) : (
                    ''
                )}
                {authServices.has(Services.scheduleDelivery) ? (
                    <Spin spinning={applicationsInfoLoading}>
                        <ServiceComponent
                            title={authServices.get(Services.scheduleDelivery).title}
                            path={authServices.get(Services.scheduleDelivery).path}
                            headerText="Заявок создано"
                            headerTextRes={
                                applicationsInfo?.data.creating
                                    ? applicationsInfo?.data.creating
                                    : '--'
                            }
                            mainTextOne="На согласовании у меня (всего)"
                            mainTextOneRes={
                                applicationsInfo?.data.toBeAgreed
                                    ? (applicationsInfo?.data.toBeAgreedSupplier ?? 0) +
                                      (applicationsInfo?.data.toBeAgreed ?? 0)
                                    : '--'
                            }
                            mainTextTwo="Просрочено"
                            mainTextTwoRes={
                                applicationsInfo?.data.overdue
                                    ? applicationsInfo?.data.overdue
                                    : '--'
                            }
                        />
                    </Spin>
                ) : (
                    ''
                )}
                {authServices.has(Services.invoice) ? (
                    <Spin spinning={registerInfoLoading}>
                        <ServiceComponent
                            title={authServices.get(Services.invoice).title}
                            path={authServices.get(Services.invoice).path}
                            headerText="Реестров отправлено"
                            headerTextRes={registerInfo?.data.sent ? registerInfo?.data.sent : '--'}
                            mainTextOne="Принято"
                            mainTextOneRes={
                                registerInfo?.data.accepted ? registerInfo?.data.accepted : '--'
                            }
                            mainTextTwo="Отработано документов"
                            mainTextTwoRes={`
                              ${
                                  registerInfo?.data.completed ? registerInfo?.data.completed : '0'
                              } из ${
                                  registerInfo?.data.numberDocuments
                                      ? registerInfo?.data.numberDocuments
                                      : '--'
                              }`}
                        />
                    </Spin>
                ) : (
                    ''
                )}
                {authServices.has(Services.priceChange) ? (
                    <ServiceComponent
                        title={authServices.get(Services.priceChange).title}
                        path={authServices.get(Services.priceChange).path}
                        headerText="Реестров отправлено"
                        headerTextRes="-"
                        mainTextOne="Принято"
                        mainTextOneRes="-"
                        mainTextTwo="Отработано документов"
                        mainTextTwoRes="0 из -"
                    />
                ) : (
                    ''
                )}
                {authServices.has(Services.outsourcing) ? (
                    <Spin spinning={registerInfoLoading}>
                        <ServiceComponent
                            title={authServices.get(Services.outsourcing).title}
                            path={authServices.get(Services.outsourcing).path}
                            headerText="Заявки"
                            headerTextRes=""
                            mainTextOne="Создано"
                            mainTextOneRes={
                                outsourcingInfo?.data.creating
                                    ? outsourcingInfo?.data.creating
                                    : '--'
                            }
                            mainTextTwo="На согласовании"
                            mainTextTwoRes={
                                outsourcingInfo?.data.toBeAgreed
                                    ? outsourcingInfo?.data.toBeAgreed
                                    : '--'
                            }
                        />
                    </Spin>
                ) : (
                    ''
                )}
            </div>
        </section>
    );
};
