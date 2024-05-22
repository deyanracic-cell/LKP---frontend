import React from "react";
import { Card, Col, Row } from "antd";
import "./styles.css";
import { authorizedServices, Services } from "base/router";
import { NavLink } from "react-router-dom";
import { IUser } from "types";

interface Props {
  user: IUser;
}

export const ServicesList: React.FC<Props> = (props) => {
  let authServices = authorizedServices(props.user.roles);
  return (
    <Card size="small" type="inner" className="services-list">
      <div className="service-heading-name">
        <p>СЕРВИСЫ</p>
      </div>
      <Row align="middle" gutter={[16, 16]}>
        {authServices.has(Services.supplierUndersupply) ? (
          <Col span={9}>
            <Row align="middle" gutter={8} wrap={false}>
              <Col>
                <NavLink
                  to={authServices.get(Services.supplierUndersupply).path}
                >
                  {React.createElement(
                    authServices.get(Services.supplierUndersupply).icon
                  )}
                </NavLink>
              </Col>
              <Col>
                <NavLink
                  className="nav-link"
                  to={authServices.get(Services.supplierUndersupply).path}
                >
                  {authServices.get(Services.supplierUndersupply).title}
                </NavLink>
              </Col>
            </Row>
          </Col>
        ) : (
          ""
        )}
        {authServices.has(Services.scheduleDelivery) ? (
          <Col span={8}>
            <Row align="middle" gutter={8} wrap={false}>
              <Col>
                <NavLink to={authServices.get(Services.scheduleDelivery).path}>
                  {React.createElement(
                    authServices.get(Services.scheduleDelivery).icon
                  )}
                </NavLink>
              </Col>
              <Col>
                <NavLink
                  className="nav-link"
                  to={authServices.get(Services.scheduleDelivery).path}
                >
                  {authServices.get(Services.scheduleDelivery).title}
                </NavLink>
              </Col>
            </Row>
          </Col>
        ) : (
          ""
        )}
        {authServices.has(Services.invoice) ? (
          <Col span={7}>
            <Row align="middle" gutter={8} wrap={false}>
              <Col>
                <NavLink to={authServices.get(Services.invoice).path}>
                  {React.createElement(authServices.get(Services.invoice).icon)}
                </NavLink>
              </Col>
              <Col>
                <NavLink
                  className="nav-link"
                  to={authServices.get(Services.invoice).path}
                >
                  {authServices.get(Services.invoice).title}
                </NavLink>
              </Col>
            </Row>
          </Col>
        ) : (
          ""
        )}
        {authServices.has(Services.priceChange) ? (
          <Col span={8}>
            <Row align="middle" gutter={8} wrap={false}>
              <Col>
                <NavLink to={authServices.get(Services.priceChange).path}>
                  {React.createElement(
                    authServices.get(Services.priceChange).icon
                  )}
                </NavLink>
              </Col>
              <Col>
                <NavLink
                  className="nav-link"
                  to={authServices.get(Services.priceChange).path}
                >
                  {authServices.get(Services.priceChange).title}
                </NavLink>
              </Col>
            </Row>
          </Col>
        ) : (
          ""
        )}
        {authServices.has(Services.outsourcing) ? (
          <Col span={7}>
            <Row align="middle" gutter={8} wrap={false}>
              <Col>
                <NavLink to={authServices.get(Services.outsourcing).path}>
                  {React.createElement(authServices.get(Services.outsourcing).icon)}
                </NavLink>
              </Col>
              <Col>
                <NavLink
                  className="nav-link"
                  to={authServices.get(Services.outsourcing).path}
                >
                  {authServices.get(Services.outsourcing).title}
                </NavLink>
              </Col>
            </Row>
          </Col>
        ) : (
          ""
        )}
      </Row>
    </Card>
  );
};

export default ServicesList;
