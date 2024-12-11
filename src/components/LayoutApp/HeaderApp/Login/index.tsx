import React, { useState } from "react";
import { Col, Row, Button } from "antd";
import { ILoginProps } from "types";
import { NavLink, useNavigate } from "react-router-dom";
import { Avatar, Dropdown } from "antd";
import type { MenuProps } from "antd";
import { ReactComponent as NotificationIcon} from "icons/notification-icon.svg";
import { ReactComponent as AsideOpenIcon } from 'icons/aside__arrow.svg'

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
  const [isOpenNotifications, setIsOpenNotifications] = useState(false)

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
      <div className="HeaderLogin">
          <Col className="HeaderLogin__loginContainer" flex={'none'}>
              <Row className="HeaderLogin__row">
                  <div className="HeaderLogin__user">
                      <Avatar
                          className="HeaderLogin__avatar"
                          icon={<UserOutlined rev={undefined} />}
                          src={props.user.avatar}
                          onClick={() =>
                              navigate('/questionnaire', { replace: true })
                          }
                      />
                      <div className="user">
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
                                                          props.user
                                                              .currentSupplier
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
                      </div>
                  </div>
                  <div className="HeaderLogin__notifications">
                      <Button
                          className="HeaderLogin__notifications-btn"
                          onClick={() =>
                              setIsOpenNotifications((prev) => !prev)
                          }
                          title={
                              isOpenNotifications ? 'Свернуть' : 'Развернуть'
                          }
                      >
                          <div className="HeaderLogin__notification-container">
                              <NotificationIcon className="HeaderLogin__notificationIcon" />
                              <div className="HeaderLogin__notification-count">
                                  <span className="HeaderLogin__notification-count-text">
                                      2
                                  </span>
                              </div>
                          </div>
                          Уведомления
                      </Button>
                  </div>
                  <button
                      className="HeaderLogin__toogle-btn" //collapsed-btn
                      onClick={props.editCollapsed}
                      title={props.menuFold ? 'Развернуть' : 'Свернуть'}
                  >
                      {/* {React.createElement(
                            props.menuFold
                                ? MenuUnfoldOutlined
                                : MenuFoldOutlined
                        )} */}
                      <AsideOpenIcon
                          className={`HeaderLogin__toogle-menu-icon ${
                              props.menuFold
                                  ? 'HeaderLogin__toogle-menu-icon_rotated'
                                  : ''
                          }`}
                      />
                  </button>
              </Row>
          </Col>
      </div>
  )
};
