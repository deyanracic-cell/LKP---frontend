import "./styles.css";
import { authorizedServices, Services } from "base/router";
import { NavLink } from "react-router-dom";
import { IUser } from "types";
import React from "react";
import { Select } from "antd/lib";
import { ReactComponent as DowloadIcon } from "../../../icons/dowload-icon.svg";
import { ReactComponent as PlusIcon } from '../../../icons/plus-icon.svg';
import { MONTH } from "const/constants";
import { ButtonDashed } from "components/ui/buttonDashed/buttonDashed";

const { Option } = Select

interface ReportsListFormProps {
    user: IUser
    currentMonth: number
    setSelectiedMonth: React.Dispatch<React.SetStateAction<string>>
}

export const ReportsListForm: React.FC<ReportsListFormProps> = (props) => {
    let authServices = authorizedServices(props.user.roles)

    return (
        <section className="ReportsListForm">
            <div className="ReportsListForm__header">
                <h3 className="ReportsListForm__title">Отчетность</h3>
                <div className="ReportsListForm__select-container">
                    <p className="ReportsListForm__select-text">Отчеты за</p>
                    <Select
                        className="ReportsListForm__select"
                        defaultValue={MONTH[props.currentMonth]}
                        onChange={(value) => props.setSelectiedMonth(value)}
                    >
                        {MONTH.map((month, index) => (
                            <Option key={index} value={index}>
                                {MONTH[index]}
                            </Option>
                        ))}
                    </Select>
                </div>
            </div>
            <div className="ReportsListForm__main">
                <div className="ReportsListForm__list">
                    {authServices.has(Services.undersupplyReport) ? (
                        <NavLink
                            className="ReportsListForm__link"
                            to={
                                authServices.get(Services.undersupplyReport)
                                    .path
                            }
                        >
                            {authServices.get(Services.undersupplyReport).title}
                            <DowloadIcon className="ReportsListForm__dowload-icon" />
                        </NavLink>
                    ) : (
                        ''
                    )}
                    {authServices.has(Services.undersupplyReport) ? (
                        <NavLink
                            className="ReportsListForm__link"
                            to={
                                authServices.get(Services.undersupplyReport)
                                    .path
                            }
                        >
                            {authServices.get(Services.undersupplyReport).title}
                            <DowloadIcon className="ReportsListForm__dowload-icon" />
                        </NavLink>
                    ) : (
                        ''
                    )}
                    {authServices.has(Services.undersupplyReport) ? (
                        <NavLink
                            className="ReportsListForm__link"
                            to={
                                authServices.get(Services.undersupplyReport)
                                    .path
                            }
                        >
                            {authServices.get(Services.undersupplyReport).title}
                            <DowloadIcon className="ReportsListForm__dowload-icon" />
                        </NavLink>
                    ) : (
                        ''
                    )}
                    {authServices.has(Services.undersupplyReport) ? (
                        <NavLink
                            className="ReportsListForm__link"
                            to={
                                authServices.get(Services.undersupplyReport)
                                    .path
                            }
                        >
                            {authServices.get(Services.undersupplyReport).title}
                            <DowloadIcon className="ReportsListForm__dowload-icon" />
                        </NavLink>
                    ) : (
                        ''
                    )}
                </div>
                <div style={{width: "187px"}}>
                    <ButtonDashed
                        text="Дополнительные отчеты"
                        icon={
                            <PlusIcon/>
                        }
                    />
                </div>
            </div>
        </section>
    )
}
