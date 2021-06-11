import React from 'react'
import { Card } from 'antd'
import './styles.css'
import { ReactComponent as UndersupplyIcon } from 'icons/undersupply.svg'
import { ReactComponent as DocumentManagerIcon } from 'icons/documentManager.svg'
import { NavLink } from 'react-router-dom'

function ReportsListForm() {
    return (
        <Card size="small" type="inner" className="undersupply-penalty-info">
            <div className="div-heading-name">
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
                                            <UndersupplyIcon />
                                        </td>
                                        <td>Отчёт 1</td>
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
                                        <td>Отчёт 2</td>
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

export default ReportsListForm
