import React from "react";
import "./styles.css";
import { authorizedServices, Services } from "base/router";
import { IUser } from "types";
import { ServiceComponent } from './supplierUndersupply'

interface Props {
  user: IUser;
}

export const ServicesList: React.FC<Props> = (props) => {
  let authServices = authorizedServices(props.user.roles);
//   console.log('authServices', authServices)
  return (
      <section className="ServicesList">
          {/* <div className="service-heading-name">
        <p>СЕРВИСЫ</p>
      </div> */}
          <div className="ServicesList__container">
              {authServices.has(Services.supplierUndersupply) ? (
                  <ServiceComponent
                      title={authServices.get(Services.supplierUndersupply).title}
                      path={authServices.get(Services.supplierUndersupply).path}
                      headerText={'Уровень сервиса чистый'}
                      headerTextRes={'90,00%'}
                      mainTextOne={'Недопоставка товара на сумму'}
                      mainTextOneRes={'511 501,83₽'}
                      mainTextTwo={'Штраф за недопоставку'}
                      mainTextTwoRes={'-'}
                  />
              ) : (
                  ''
              )}
              {authServices.has(Services.scheduleDelivery) ? (
                  <ServiceComponent
                      title={authServices.get(Services.scheduleDelivery).title}
                      path={authServices.get(Services.scheduleDelivery).path}
                      headerText={'Уровень сервиса чистый'}
                      headerTextRes={'90,00%'}
                      mainTextOne={'Недопоставка товара на сумму'}
                      mainTextOneRes={'511 501,83₽'}
                      mainTextTwo={'Штраф за недопоставку'}
                      mainTextTwoRes={'-'}
                  />
              ) : (
                  ''
              )}
              {authServices.has(Services.invoice) ? (
                  <ServiceComponent
                      title={authServices.get(Services.invoice).title}
                      path={authServices.get(Services.invoice).path}
                      headerText={'Реестров отправлено'}
                      headerTextRes={'-'}
                      mainTextOne={'Принято'}
                      mainTextOneRes={'-'}
                      mainTextTwo={'Отработано документов'}
                      mainTextTwoRes={'0 из -'}
                  />
              ) : (
                  ''
              )}
              {authServices.has(Services.priceChange) ? (
                  <ServiceComponent
                      title={authServices.get(Services.priceChange).title}
                      path={authServices.get(Services.priceChange).path}
                      headerText={'Реестров отправлено'}
                      headerTextRes={'-'}
                      mainTextOne={'Принято'}
                      mainTextOneRes={'-'}
                      mainTextTwo={'Отработано документов'}
                      mainTextTwoRes={'0 из -'}
                  />
              ) : (
                  ''
              )}
              {authServices.has(Services.outsourcing) ? (
                  <ServiceComponent
                      title={authServices.get(Services.outsourcing).title}
                      path={authServices.get(Services.outsourcing).path}
                      headerText={'Реестров отправлено'}
                      headerTextRes={'-'}
                      mainTextOne={'Принято'}
                      mainTextOneRes={'-'}
                      mainTextTwo={'Отработано документов'}
                      mainTextTwoRes={'0 из -'}
                  />
              ) : (
                  ''
              )}
          </div>
      </section>
  )
};

export default ServicesList;
    // <Card size="small" type="inner" className="services-list">
    //     <div className="service-heading-name">
    //         <p>СЕРВИСЫ</p>
    //     </div>
    //     <Row align="middle" gutter={[16, 16]}>
    //         {authServices.has(Services.supplierUndersupply) ? (
    //             <Col span={9}>
    //                 <Row align="middle" gutter={8} wrap={false}>
    //                     <Col>
    //                         <NavLink
    //                             to={
    //                                 authServices.get(
    //                                     Services.supplierUndersupply
    //                                 ).path
    //                             }
    //                         >
    //                             {React.createElement(
    //                                 authServices.get(
    //                                     Services.supplierUndersupply
    //                                 ).icon
    //                             )}
    //                         </NavLink>
    //                     </Col>
    //                     <Col>
    //                         <NavLink
    //                             className="nav-link"
    //                             to={
    //                                 authServices.get(
    //                                     Services.supplierUndersupply
    //                                 ).path
    //                             }
    //                         >
    //                             {
    //                                 authServices.get(
    //                                     Services.supplierUndersupply
    //                                 ).title
    //                             }
    //                         </NavLink>
    //                     </Col>
    //                 </Row>
    //             </Col>
    //         ) : (
    //             ''
    //         )}
    //         {authServices.has(Services.scheduleDelivery) ? (
    //             <Col span={8}>
    //                 <Row align="middle" gutter={8} wrap={false}>
    //                     <Col>
    //                         <NavLink
    //                             to={
    //                                 authServices.get(Services.scheduleDelivery)
    //                                     .path
    //                             }
    //                         >
    //                             {React.createElement(
    //                                 authServices.get(Services.scheduleDelivery)
    //                                     .icon
    //                             )}
    //                         </NavLink>
    //                     </Col>
    //                     <Col>
    //                         <NavLink
    //                             className="nav-link"
    //                             to={
    //                                 authServices.get(Services.scheduleDelivery)
    //                                     .path
    //                             }
    //                         >
    //                             {
    //                                 authServices.get(Services.scheduleDelivery)
    //                                     .title
    //                             }
    //                         </NavLink>
    //                     </Col>
    //                 </Row>
    //             </Col>
    //         ) : (
    //             ''
    //         )}
    //         {authServices.has(Services.invoice) ? (
    //             <Col span={7}>
    //                 <Row align="middle" gutter={8} wrap={false}>
    //                     <Col>
    //                         <NavLink
    //                             to={authServices.get(Services.invoice).path}
    //                         >
    //                             {React.createElement(
    //                                 authServices.get(Services.invoice).icon
    //                             )}
    //                         </NavLink>
    //                     </Col>
    //                     <Col>
    //                         <NavLink
    //                             className="nav-link"
    //                             to={authServices.get(Services.invoice).path}
    //                         >
    //                             {authServices.get(Services.invoice).title}
    //                         </NavLink>
    //                     </Col>
    //                 </Row>
    //             </Col>
    //         ) : (
    //             ''
    //         )}
    //         {authServices.has(Services.priceChange) ? (
    //             <Col span={8}>
    //                 <Row align="middle" gutter={8} wrap={false}>
    //                     <Col>
    //                         <NavLink
    //                             to={authServices.get(Services.priceChange).path}
    //                         >
    //                             {React.createElement(
    //                                 authServices.get(Services.priceChange).icon
    //                             )}
    //                         </NavLink>
    //                     </Col>
    //                     <Col>
    //                         <NavLink
    //                             className="nav-link"
    //                             to={authServices.get(Services.priceChange).path}
    //                         >
    //                             {authServices.get(Services.priceChange).title}
    //                         </NavLink>
    //                     </Col>
    //                 </Row>
    //             </Col>
    //         ) : (
    //             ''
    //         )}
    //         {authServices.has(Services.outsourcing) ? (
    //             <Col span={7}>
    //                 <Row align="middle" gutter={8} wrap={false}>
    //                     <Col>
    //                         <NavLink
    //                             to={authServices.get(Services.outsourcing).path}
    //                         >
    //                             {React.createElement(
    //                                 authServices.get(Services.outsourcing).icon
    //                             )}
    //                         </NavLink>
    //                     </Col>
    //                     <Col>
    //                         <NavLink
    //                             className="nav-link"
    //                             to={authServices.get(Services.outsourcing).path}
    //                         >
    //                             {authServices.get(Services.outsourcing).title}
    //                         </NavLink>
    //                     </Col>
    //                 </Row>
    //             </Col>
    //         ) : (
    //             ''
    //         )}
    //     </Row>
    // </Card>