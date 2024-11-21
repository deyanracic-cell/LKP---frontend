import React from "react";
import { Col, Row, Button } from "antd";
import { ILoginProps } from "types";
import { NavLink, useNavigate } from "react-router-dom";
import { Avatar, Dropdown } from "antd";
import type { MenuProps } from "antd";
import {
  UserOutlined,
  MenuUnfoldOutlined,
  MenuFoldOutlined,
  ExportOutlined,
  ImportOutlined,
  CaretDownOutlined,
} from "@ant-design/icons";
import "./styles.css";
import { selectSupplierWithIdState } from "selectors";

export const HeaderLogin: React.FC<ILoginProps> = (props) => {
  const navigate = useNavigate()
  const onClick: MenuProps["onClick"] = ({ key }: { key: string }) => {
    props.editSupplier(selectSupplierWithIdState(props.user, key));
  };

  const items: MenuProps["items"] = props.user.suppliers.map(
    ({ id, value }) => ({
      label: value,
      key: id,
    })
  );

  // (
  //     <Menu
  //         onClick={supplierOnClick}
  //         items={props.user.suppliers.map(({ id, value }) => ({
  //             label: value,
  //             key: id,
  //         }))}
  //     />
  // )

  return (
      <Row className="siderHeader">
          <Col className="loginContainer" flex={'none'}>
              <Row className="login">
                  <Col span={4} style={{ marginTop: '15px' }}>
                      <Avatar
                          style={{ backgroundColor: '#d0e6f0', cursor: 'pointer' }}
                          icon={<UserOutlined rev={undefined} />}
                          src={props.user.avatar}
                          onClick={() =>
                              navigate('/questionnaire', { replace: true })
                          }
                      ></Avatar>
                  </Col>
                  <Col span={16} className="user">
                      {props.user.login ? (
                          <div>
                              <span
                                  className={
                                      props.menuFold
                                          ? 'wrapper'
                                          : 'wrapper open'
                                  }
                              >
                                  {!props.menuFold ? props.user.name : ''}
                              </span>
                              <NavLink
                                  className="link-logout"
                                  title="Выйти"
                                  to={'#'}
                                  onClick={props.logout}
                              >
                                  {React.createElement(ExportOutlined)}
                              </NavLink>
                              <br />
                              {items.length ? (
                                  <span
                                      className={
                                          props.menuFold
                                              ? 'wrapper'
                                              : 'wrapper open'
                                      }
                                  >
                                      <Dropdown menu={{ items, onClick }}>
                                          <div className="subtitle">
                                              <span>
                                                  {
                                                      props.user.currentSupplier
                                                          ?.value
                                                  }
                                                  <CaretDownOutlined
                                                      rev={undefined}
                                                  />
                                              </span>
                                          </div>
                                      </Dropdown>
                                  </span>
                              ) : (
                                  ''
                              )}
                          </div>
                      ) : (
                          <div className="header-login">
                              <span>{!props.menuFold ? 'Войти' : ''}</span>
                              <NavLink
                                  className="link-logout"
                                  to={'/login'}
                                  title="Авторизация в ЛКП"
                              >
                                  {React.createElement(ImportOutlined)}
                              </NavLink>
                          </div>
                      )}
                  </Col>
                  <Col span={4}>
                      <Button
                          className="collapsed-btn"
                          onClick={props.editCollapsed}
                          title={props.menuFold ? 'Развернуть' : 'Свернуть'}
                      >
                          {React.createElement(
                              props.menuFold
                                  ? MenuUnfoldOutlined
                                  : MenuFoldOutlined
                          )}
                      </Button>
                  </Col>
              </Row>
          </Col>
      </Row>
  )
};
