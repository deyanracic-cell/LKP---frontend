import React from 'react'
import { Card } from 'antd'
import './styles.css'
import { authorizedServices, Services } from 'base/router'
import { NavLink } from 'react-router-dom'
import { IUser } from 'types'

interface Props {
    user: IUser
}

export const ServicesList: React.FC<Props> = (props) => {
    let authServices = authorizedServices(props.user.roles)
    return (
        <Card size="small" type="inner" className="services-list">
            <div className="service-heading-name">
                <p>СЕРВИСЫ</p>
            </div>
            <table cellPadding={4}>
                <thead>
                    <tr>
                        {authServices.has(Services.supplierUndersupply) ? (
                            <td>
                                {/* {' '} */}
                                <table cellPadding={3}>
                                    <thead>
                                        <tr>
                                            <td>
                                                <NavLink
                                                    to={
                                                        authServices.get(
                                                            Services.supplierUndersupply
                                                        ).path
                                                    }
                                                >
                                                    {React.createElement(
                                                        authServices.get(
                                                            Services.supplierUndersupply
                                                        ).icon
                                                    )}
                                                </NavLink>
                                            </td>
                                            <td>
                                                <NavLink
                                                    className="nav-link"
                                                    to={
                                                        authServices.get(
                                                            Services.supplierUndersupply
                                                        ).path
                                                    }
                                                >
                                                    {
                                                        authServices.get(
                                                            Services.supplierUndersupply
                                                        ).title
                                                    }
                                                </NavLink>
                                            </td>
                                        </tr>
                                    </thead>
                                </table>
                            </td>
                        ) : (
                            ''
                        )}
                        {authServices.has(Services.scheduleDelivery) ? (
                            <td>
                                {/* {' '} */}
                                <table cellPadding={3}>
                                    <thead>
                                        <tr>
                                            <td>
                                                <NavLink
                                                    to={
                                                        authServices.get(
                                                            Services.scheduleDelivery
                                                        ).path
                                                    }
                                                >
                                                    {React.createElement(
                                                        authServices.get(
                                                            Services.scheduleDelivery
                                                        ).icon,
                                                        {className: 'iconAnt'}
                                                    )}
                                                </NavLink>
                                            </td>
                                            <td>
                                                <NavLink
                                                    className="nav-link"
                                                    to={
                                                        authServices.get(
                                                            Services.scheduleDelivery
                                                        ).path
                                                    }
                                                >
                                                    {
                                                        authServices.get(
                                                            Services.scheduleDelivery
                                                        ).title
                                                    }
                                                </NavLink>
                                            </td>
                                        </tr>
                                    </thead>
                                </table>
                            </td>
                        ) : (
                            ''
                        )}
                        {authServices.has(Services.invoice) ? (
                            <td>
                                {/* {' '} */}
                                <table cellPadding={3}>
                                    <thead>
                                        <tr>
                                            <td>
                                                <NavLink
                                                    to={
                                                        authServices.get(
                                                            Services.invoice
                                                        ).path
                                                    }
                                                >
                                                    {React.createElement(
                                                        authServices.get(
                                                            Services.invoice
                                                        ).icon
                                                    )}
                                                </NavLink>
                                            </td>
                                            <td>
                                                <NavLink
                                                    className="nav-link"
                                                    to={
                                                        authServices.get(
                                                            Services.invoice
                                                        ).path
                                                    }
                                                >
                                                    {
                                                        authServices.get(
                                                            Services.invoice
                                                        ).title
                                                    }
                                                </NavLink>
                                            </td>
                                        </tr>
                                    </thead>
                                </table>
                            </td>
                        ) : (
                            ''
                        )}
                    </tr>
                    <tr>
                        {authServices.has(Services.priceChange) ? (
                            <td>
                                {/* {' '} */}
                                <table cellPadding={3}>
                                    <thead>
                                        <tr>
                                            <td>
                                                <NavLink
                                                    to={
                                                        authServices.get(
                                                            Services.priceChange
                                                        ).path
                                                    }
                                                >
                                                    {React.createElement(
                                                        authServices.get(
                                                            Services.priceChange
                                                        ).icon
                                                    )}
                                                </NavLink>
                                            </td>
                                            <td>
                                                <NavLink
                                                    className="nav-link"
                                                    to={
                                                        authServices.get(
                                                            Services.priceChange
                                                        ).path
                                                    }
                                                >
                                                    {
                                                        authServices.get(
                                                            Services.priceChange
                                                        ).title
                                                    }
                                                </NavLink>
                                            </td>
                                        </tr>
                                    </thead>
                                </table>
                            </td>
                        ) : (
                            ''
                        )}
                        </tr>
                </thead>
            </table>
        </Card>
    )
}

export default ServicesList
