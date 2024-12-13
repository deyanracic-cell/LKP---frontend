import React, { useState } from "react";
import { Col, Row, Button, List, Divider, Dropdown } from 'antd'
import { ILoginProps } from "types";
import { NavLink, useNavigate } from "react-router-dom";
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
          <div className="HeaderLogin__loginContainer">
              <div className="HeaderLogin__row">
                  <div className="HeaderLogin__user">
                      <image
                          className="HeaderLogin__avatar"
                          onClick={() =>
                              navigate('/questionnaire', { replace: true })
                          }
                      >
                          <UserOutlined rev={undefined} />
                      </image>
                      {/* <Avatar
                          className="HeaderLogin__avatar"
                          icon={<UserOutlined rev={undefined} />}
                          src={props.user.avatar}
                          onClick={() =>
                              navigate('/questionnaire', { replace: true })
                          }
                      /> */}
                      <div
                          className={`HeaderLogin__user-info ${
                              props.menuFold
                                  ? 'HeaderLogin__user-info_opacity'
                                  : ''
                          }`}
                      >
                          {props.user.login ? (
                              <>
                                  <div className="HeaderLogin__user-info-top">
                                      <p className="HeaderLogin__login">
                                          {!props.menuFold
                                              ? props.user.name
                                              : ''}
                                      </p>
                                      <NavLink
                                          className="HeaderLogin__link-logout"
                                          title="Выйти"
                                          to={'#'}
                                          onClick={props.logout}
                                      >
                                          {React.createElement(ExportOutlined)}
                                      </NavLink>
                                  </div>
                                  {items.length ? (
                                      <span
                                          className={`HeaderLogin__wrapper ${
                                              props.menuFold
                                                  ? ''
                                                  : 'HeaderLogin__wrapper_open'
                                          }`}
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
                              </>
                          ) : (
                              <div className="HeaderLogin__user-info-top">
                                  <p className="HeaderLogin__login">
                                      {!props.menuFold ? 'Войти' : ''}
                                  </p>
                                  <NavLink
                                      className="HeaderLogin__link-logout"
                                      to={'/login'}
                                      title="Авторизация в ЛКП"
                                  >
                                      {React.createElement(ImportOutlined)}
                                  </NavLink>
                              </div>
                          )}
                      </div>
                  </div>
                  {/* {props.user?.login && props.user?.uuid ? (
                      <div className="HeaderLogin__notifications">
                          <Dropdown
                              overlay={props.content}
                              trigger={['click']}
                              overlayClassName="HeaderLogin__notifications-overlay"
                          >
                              <button
                                  className="HeaderLogin__notifications-btn"
                                  onClick={() => {
                                      if (props.menuFold) {
                                          props.editCollapsed()
                                      }
                                  }}
                              >
                                  <div className="HeaderLogin__notification-container">
                                      <NotificationIcon className="HeaderLogin__notificationIcon" />
                                      <div className="HeaderLogin__notification-count">
                                          <span className="HeaderLogin__notification-count-text">
                                              2
                                          </span>
                                      </div>
                                  </div>
                                  <p
                                      className={`HeaderLogin__notification-btn-text ${
                                          props.menuFold
                                              ? 'HeaderLogin__notification-btn-text_opacity'
                                              : ''
                                      }`}
                                  >
                                      Уведомления
                                  </p>
                              </button>
                          </Dropdown>
                      </div>
                  ) : (
                      <></>
                  )} */}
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
              </div>
          </div>
      </div>
  )
};
