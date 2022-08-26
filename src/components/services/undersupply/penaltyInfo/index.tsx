import React from 'react'
import { Button, Card } from 'antd'
import './styles.css'
import { PenaltyInfoFormPropsType } from 'types'
import { NavLink } from 'react-router-dom'
import {authorizedServices, Services} from 'base/router' 

export const PenaltyInfoForm: React.FC<PenaltyInfoFormPropsType> = (props) => {
    let authServices = authorizedServices(props.user.roles)
    return (
        <Card
            size="small"
            type="inner"
            loading={props.loading}
            className="undersupply-penalty-info"
        >
            <div className="div-heading">
                <div className="div-heading-name">{`РЕЕСТР ШТРАФОВ`}</div>
                <p>{props.penaltyInfo.reportingDate ? props.penaltyInfo.reportingDate  : "не найдено"}</p>
            </div>
            <table cellPadding={5} width={'100%'}>
                <thead>
                    <tr>
                        <td>Уровень сервиса чистый</td>
                        <td className="td-value">
                            {props.penaltyInfo.pureServiceLevel}
                        </td>
                    </tr>
                    <tr>
                        <td>Недопоставка товара на сумму</td>
                        <td className="td-value">
                            {props.penaltyInfo.undersupplyAmount}
                        </td>
                    </tr>
                    <tr>
                        <td>Штраф за недопоставку товара</td>
                        <td className="td-value">
                            {props.penaltyInfo.fineAmount}
                        </td>
                    </tr>
                </thead>
            </table>
            {authServices.has(Services.penaltyregistry) ?
            <NavLink to={authServices.get(Services.penaltyregistry).path}>
                <Button
                    className="button-detail"
                    type="primary"
                    size="small"
                    block
                >
                    Подробнее
                </Button>
            </NavLink> 
            : ''}
        </Card>
    )
}
