import React from 'react'
import { Card } from 'antd'
import './styles.css'
import { ReactComponent as UndersupplyIcon } from 'icons/undersupply.svg'
import { ReactComponent as DocumentManagerIcon } from 'icons/documentManager.svg'
import { NavLink } from 'react-router-dom'

function ServicesListForm() {
    return (
        <Card size="small" type="inner" className="undersupply-penalty-info">
            <div className="div-heading-name">
                <p>СЕРВИСЫ</p>
            </div>
            <table cellPadding={4}>
                <thead>
                    <tr>
                        <td>
                            {' '}
                            <table cellPadding={3}>
                                <thead>
                                    <tr>
                                        <td>
                                            <NavLink to="/services/undersupply">
                                                <UndersupplyIcon />
                                            </NavLink>
                                        </td>
                                        <td>
                                            <NavLink
                                                className="nav-link"
                                                to="/services/undersupply"
                                            >
                                                Недопоставки
                                            </NavLink>
                                        </td>
                                    </tr>
                                </thead>
                            </table>
                        </td>
                        <td>
                            {' '}
                            <table cellPadding={3}>
                                <thead>
                                    <tr>
                                        <td>
                                            <DocumentManagerIcon />
                                        </td>
                                        <td>Диспетчер документов</td>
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

export default ServicesListForm
