import { Card, Col, Row } from "antd";
import "./styles.css";
import { authorizedServices, Services } from "base/router";
import { NavLink } from "react-router-dom";
import { IUser } from "types";
import React from "react";

interface Props {
  user: IUser;
}

export const ReportsListForm: React.FC<Props> = (props) => {
  let authServices = authorizedServices(props.user.roles);
  return (
    <Card size="small" type="inner" className="report-list">
      <div className="report-heading-name">
        <p>ОТЧЁТЫ</p>
      </div>
      <Row align="middle" gutter={[16, 16]}>
        {authServices.has(Services.undersupplyReport) ? (
          <Col span={12}>
            <Row align="middle" gutter={8} wrap={false}>
              <Col>
                <NavLink
                  to={authServices.get(Services.undersupplyReport).path}
                >
                  {React.createElement(
                    authServices.get(Services.undersupplyReport).icon
                  )}
                </NavLink>
              </Col>
              <Col>
                <NavLink
                  className="nav-link"
                  to={authServices.get(Services.undersupplyReport).path}
                >
                  {authServices.get(Services.undersupplyReport).title}
                </NavLink>
              </Col>
            </Row>
          </Col>
        ) : (
          ""
        )}
      </Row>
      {/* <table cellPadding={4}>
        <thead>
          <tr>
            {authServices.has(Services.undersupplyReport) ? (
              <td>
                <table cellPadding={4}>
                  <thead>
                    <tr>
                      <td>
                        <NavLink
                          to={authServices.get(Services.undersupplyReport).path}
                        >
                          {React.createElement(
                            authServices.get(Services.undersupplyReport).icon
                          )}
                        </NavLink>
                      </td>
                      <td>
                        <NavLink
                          className="nav-link"
                          to={authServices.get(Services.undersupplyReport).path}
                        >
                          {authServices.get(Services.undersupplyReport).title}
                        </NavLink>
                      </td>
                    </tr>
                  </thead>
                </table>
              </td>
            ) : (
              <td></td>
            )}
          </tr>
        </thead>
      </table> */}
    </Card>
  );
};
