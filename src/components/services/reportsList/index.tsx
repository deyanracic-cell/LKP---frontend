import "./styles.css";
import { authorizedServices, Services } from "base/router";
import { NavLink } from "react-router-dom";
import { IUser } from "types";
import React from "react";
import { Select } from "antd/lib";
import { ReactComponent as DowloadIcon } from "../../../icons/dowload-icon.svg";
import { ReactComponent as PlusIcon } from '../../../icons/plus-icon.svg';
import { MONTH } from "const/constants";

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
                <button className="ReportsListForm__additionally">
                    <p className="ReportsListForm__additionally-text">
                        Дополнительные отчеты
                    </p>
                    <PlusIcon className="ReportsListForm__additionally-icon" />
                </button>
            </div>
        </section>
    )
}

    // <Card size="small" type="inner" className="report-list">
    //     <div className="report-heading-name">
    //         <p>ОТЧЁТЫ</p>
    //     </div>
    //     <Row align="middle" gutter={[16, 16]}>
    //         {authServices.has(Services.undersupplyReport) ? (
    //             <Col span={12}>
    //                 <Row align="middle" gutter={8} wrap={false}>
    //                     <Col>
    //                         <NavLink
    //                             to={
    //                                 authServices.get(Services.undersupplyReport)
    //                                     .path
    //                             }
    //                         >
    //                             {React.createElement(
    //                                 authServices.get(Services.undersupplyReport)
    //                                     .icon
    //                             )}
    //                         </NavLink>
    //                     </Col>
    //                     <Col>
    //                         <NavLink
    //                             className="nav-link"
    //                             to={
    //                                 authServices.get(Services.undersupplyReport)
    //                                     .path
    //                             }
    //                         >
    //                             {
    //                                 authServices.get(Services.undersupplyReport)
    //                                     .title
    //                             }
    //                         </NavLink>
    //                     </Col>
    //                 </Row>
    //             </Col>
    //         ) : (
    //             ''
    //         )}
    //     </Row>
    // </Card>