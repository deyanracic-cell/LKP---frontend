import { Card } from 'antd'
import './styles.css'
import { ReactComponent as UndersupplyIcon } from 'icons/undersupply.svg'
import { NavLink } from 'react-router-dom'
import React from 'react'

function ReportsList() {
    return (
        <Card size="small" type="inner" className="report-list">
            <div className="report-heading-name">
                <p>ОТЧЁТЫ</p>
            </div>
            <table cellPadding={4}>
                <thead>
                    <tr>
                        <td>
                            {' '}
                            <table cellPadding={4}>
                                <thead>
                                    <tr>
                                        <td>
                                            <NavLink to="/services/undersupplyReport">
                                                <UndersupplyIcon />
                                            </NavLink>
                                        </td>
                                        <td>
                                            <NavLink
                                                className="nav-link"
                                                to="/services/undersupplyReport"
                                            >
                                                Уровень сервиса
                                            </NavLink>
                                        </td>
                                    </tr>
                                </thead>
                            </table>
                        </td>
                    </tr>
                </thead>
            </table>
        </Card>
    )
}

export default ReportsList
