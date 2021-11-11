import { Card } from 'antd'
import './styles.css'
import { ReactComponent as UndersupplyIcon } from 'icons/undersupply.svg'
import {authorizedServices, Services} from 'base/router' 
import { NavLink } from 'react-router-dom'
import { IUser } from 'types'
import React from 'react'

interface Props {
    user: IUser
}

function ReportsList(props: Props) {
    let authServices = authorizedServices(props.user.roles)
    return (
        <Card size="small" type="inner" className="report-list">
            <div className="report-heading-name">
                <p>ОТЧЁТЫ</p>
            </div>
            <table cellPadding={4}>
                <thead>
                    <tr>
                        {authServices.has(Services.undersupplyReport) ?  
                        <td>
                            {' '}
                            <table cellPadding={4}>
                                <thead>
                                    <tr>
                                        <td>
                                            <NavLink to={authServices.get(Services.undersupplyReport).path}>
                                                <UndersupplyIcon />
                                            </NavLink>
                                        </td>
                                        <td>
                                            <NavLink
                                                className="nav-link"
                                                to={authServices.get(Services.undersupplyReport).path}
                                            >
                                                {authServices.get(Services.undersupplyReport).title}
                                            </NavLink>
                                        </td>
                                    </tr>
                                </thead>
                            </table>
                        </td>
                        : ''}
                    </tr>
                </thead>
            </table>
        </Card>
    )
}

export default ReportsList
