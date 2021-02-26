import React from 'react'
import { Menu } from 'antd'
import { NavLink } from 'react-router-dom'
import './styles.css'

export function MainMenu() {
    return (
        <Menu
            className="mainMenu"
            defaultSelectedKeys={['mainMenu_main']}
            mode="horizontal"
            theme="light"
        >
            <Menu.Item
                key={'mainMenu_main'}
                title="Главная"
                className="mainMenu"
            >
                <NavLink to="/">Информация</NavLink>
            </Menu.Item>

            <Menu.Item
                key={'mainMenu_services'}
                title="Сервисы"
                className="mainMenu"
            >
                <NavLink to="/services">Сервисы</NavLink>
            </Menu.Item>

            <Menu.Item
                key={'mainMenu_reports'}
                title="Отчёты"
                className="mainMenu"
            >
                <NavLink to="/reports">Отчёты</NavLink>
            </Menu.Item>
        </Menu>
    )
}
