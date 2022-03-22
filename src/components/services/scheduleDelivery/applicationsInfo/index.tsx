import React from 'react'
import { Button, Card } from 'antd'
import './styles.css'
import { IApplicationsInfoFormProps } from 'types'
import { NavLink } from 'react-router-dom'


export const ApplicationsInfoForm: React.FC<IApplicationsInfoFormProps> = (props) => {
    return (
        <Card
            size="small"
            type="inner"
            loading={props.loading}
            className="schedule-applications-info"
        >
            <div className="div-heading">
                <div className="div-heading-name">{`ГРАФИК ДОСТАВКИ`}</div>
                <p>{`Заявки на изменение условий`}</p>
            </div>
            <table cellPadding={5} width={'100%'}>
                <thead>
                    <tr>
                        <td>Заявок создано</td>
                        <td className="td-value">
                            {props.applicationsInfo.creating}
                        </td>
                    </tr>
                    <tr>
                        <td>На согласовании у меня (всего)</td>
                        <td className="td-value">
                            {props.applicationsInfo.toBeAgreedSupplier} ({props.applicationsInfo.toBeAgreed})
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
