/* eslint-disable */

import React from "react"
import { Dropdown } from "antd"
import { ILoginProps } from "types"
import { NavLink, Link } from "react-router-dom"
import type { MenuProps } from "antd"
import { ReactComponent as AsideOpenIcon } from "icons/aside-arrow.svg"
import { ReactComponent as EditQuestionnary } from "icons/edit-pencil.svg"
import {
    UserOutlined,
    ExportOutlined,
    ImportOutlined,
    CaretDownOutlined,
} from "@ant-design/icons"
import { selectSupplierWithIdState } from "selectors"
import { NotificationContainer } from "containers/notification"
import { userActions } from "redux/actions"
import { useAppDispatch } from "redux/store"
import { useSelector } from "react-redux"
import { IRootState } from "redux/reducers/state"
import "./styles.css"

export const HeaderLogin: React.FC<ILoginProps> = (props) => {
    const dispatch = useAppDispatch()
    const isAvailable1C = useSelector(
        (state: IRootState) => state.user.isAvailable1C
    )
    const isNotOutsourcing =
        props.user?.type !== "outsourcing" &&
        !props.user?.roles.includes("supplier-outsourcing")

    const onClick: MenuProps["onClick"] = ({ key }: { key: string }) => {
        props.editSupplier(selectSupplierWithIdState(props.user, key))
    }

    const closeAvailable1CMessage = () => {
        if (!isAvailable1C) {
            dispatch(userActions.setAvailable1C(true))
        }
    }

    const items: MenuProps["items"] = props.user.suppliers.map(
        ({ id, value }) => {
            return {
                label: value,
                key: id,
            }
        }
    )

    return (
        <div className="HeaderLogin">
            <div className="HeaderLogin__loginContainer">
                <div className="HeaderLogin__row">
                    <div className="HeaderLogin__user">
                        <image className="HeaderLogin__avatar">
                            <UserOutlined rev={undefined} />
                        </image>
                        <div
                            className={`HeaderLogin__user-info ${
                                props.menuFold
                                    ? "HeaderLogin__user-info_opacity"
                                    : ""
                            }`}
                        >
                            {props.user.login ? (
                                <>
                                    <div className="HeaderLogin__user-info-top">
                                        <p className="HeaderLogin__login">
                                            {!props.menuFold
                                                ? props.user.name
                                                : ""}
                                        </p>
                                        <NavLink
                                            className="HeaderLogin__link-logout"
                                            title="Выйти"
                                            to={"#"}
                                            onClick={props.logout}
                                        >
                                            {React.createElement(
                                                ExportOutlined
                                            )}
                                        </NavLink>
                                    </div>
                                    {items.length ? (
                                        <span
                                            className={`HeaderLogin__wrapper ${
                                                props.menuFold
                                                    ? ""
                                                    : "HeaderLogin__wrapper_open"
                                            }`}
                                        >
                                            <Dropdown menu={{ items, onClick }}>
                                                <div className="HeaderLogin__supplier">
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
                                        ""
                                    )}
                                </>
                            ) : (
                                <div className="HeaderLogin__user-info-top">
                                    <p className="HeaderLogin__login">
                                        {!props.menuFold ? "Войти" : ""}
                                    </p>
                                    <NavLink
                                        className="HeaderLogin__link-logout"
                                        to="/login"
                                        title="Авторизация в ЛКП"
                                        onClick={closeAvailable1CMessage}
                                    >
                                        {React.createElement(ImportOutlined)}
                                    </NavLink>
                                </div>
                            )}
                        </div>
                    </div>
                    {props.user?.login ? (
                        <>
                            {isNotOutsourcing && (
                                <Link
                                    className={`HeaderLogin__questionnaire ${props.menuFold ? "HeaderLogin__questionnaire_opacity" : ""}`}
                                    to="/questionnaire"
                                >
                                    Анкетные данные
                                    <div className="HeaderLogin__questionnaireIcon">
                                        <EditQuestionnary />
                                    </div>
                                </Link>
                            )}

                            <NotificationContainer
                                menuFold={props.menuFold}
                                editCollapsed={props.editCollapsed}
                            />
                        </>
                    ) : null}
                    <button
                        className="HeaderLogin__toogle-btn" //collapsed-btn
                        onClick={props.editCollapsed}
                        title={props.menuFold ? "Развернуть" : "Свернуть"}
                    >
                        {/* {React.createElement(
                            props.menuFold
                                ? MenuUnfoldOutlined
                                : MenuFoldOutlined
                        )} */}
                        <AsideOpenIcon
                            className={`HeaderLogin__toogle-menu-icon ${
                                props.menuFold
                                    ? "HeaderLogin__toogle-menu-icon_rotated"
                                    : ""
                            }`}
                        />
                    </button>
                </div>
            </div>
        </div>
    )
}
