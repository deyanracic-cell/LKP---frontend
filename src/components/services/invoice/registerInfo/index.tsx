import React from 'react'
import { Button, Card } from 'antd'
import './styles.css'
import { ApplicationsInfoFormPropsType } from 'types'
import { NavLink } from 'react-router-dom'

function RegisterInfoForm(props: ApplicationsInfoFormPropsType) {
    return (
        <Card
            size="small"
            type="inner"
            loading={props.loading}
            className="register-info"
        >
            <div className="div-heading">
                <div className="div-heading-name">{`ДИСПЕТЧЕР ДОКУМЕНТОВ`}</div>
                <p>{props.supplier}</p>
            </div>
            <table cellPadding={5} width={'100%'}>
                <thead>
                    <tr>
                        <td>реестров создано</td>
                        <td className="td-value">
                            {props.applicationsInfo.creating}
                        </td>
                    </tr>
                    <tr>
                        <td>На согласовании</td>
                        <td className="td-value">
                            {props.applicationsInfo.toBeAgreedSupplier} (
                            {props.applicationsInfo.toBeAgreed})
                        </td>
                    </tr>
                    <tr>
                        <td>Просрочено</td>
                        <td className="td-value">
                            {props.applicationsInfo.overdue}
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

export default ApplicationsInfoForm
