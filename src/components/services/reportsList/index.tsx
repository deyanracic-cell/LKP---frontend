import { Card } from 'antd'
import './styles.css'
import { ReactComponent as UndersupplyIcon } from 'icons/undersupply.svg'
import { ReactComponent as DocumentManagerIcon } from 'icons/documentManager.svg'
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
                                            <UndersupplyIcon />
                                        </td>
                                        <td>Уровень сервиса</td>
                                    </tr>
                                </thead>
                            </table>
                        </td>
                        <td>
                            {' '}
                            <table cellPadding={4}>
                                <thead>
                                    <tr>
                                        <td>
                                            <DocumentManagerIcon />
                                        </td>
                                        <td>Анализ причин недопоставок</td>
                                    </tr>
                                </thead>
                            </table>
                        </td>
                    </tr>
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
                                                Недопоставки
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
