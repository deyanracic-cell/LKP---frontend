import React from 'react'
import { Button, Card } from 'antd'
import './styles.css'

import { NavLink } from 'react-router-dom'
import { IRegisterInfoFormProps } from 'types'

export const RegisterInfoForm: React.FC<IRegisterInfoFormProps> = (
    props: IRegisterInfoFormProps
) => {
    return (
        <Card
            size="small"
            type="inner"
            loading={props.loading}
            className="register-info"
        >
            <div className="div-heading">
                <div className="div-heading-name">{`ДИСПЕТЧЕР ДОКУМЕНТОВ`}</div>
                <p>Реестры СФ</p>
            </div>
            <table cellPadding={5} width={'100%'}>
                <thead>
                    <tr>
                        <td>Реестров отправлено</td>
                        <td className="td-value">{props.registerInfo.sent}</td>
                    </tr>
                    <tr>
                        <td>Принято</td>
                        <td className="td-value">
                            {props.registerInfo.accepted}
                        </td>
                    </tr>
                    <tr>
                        <td>Отработано документов</td>
                        <td className="td-value">
                            {props.registerInfo.worked} из
                            {props.registerInfo.invoiceTotal}
                        </td>
                    </tr>
                </thead>
            </table>
            <NavLink to={props.path}>
                <Button
                    className="button-detail"
                    type="primary"
                    size="small"
                    block
                >
                    Подробнее
                </Button>
            </NavLink>
        </Card>
    )
}
