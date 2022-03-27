import React from 'react'
import { Menu } from 'antd'
import { NavLink } from 'react-router-dom'
import { IMenu } from 'types'
import './styles.css'


export const ServicesMenu: React.FC<IMenu> = (props: IMenu) => {
    const menuItems = props.menuItems
    const locationPath = props.pathname
    return (
        <div className="services-menu">
            <div className="hr-line"></div>
                <Menu
                    selectedKeys={[props.selectedKeys]}
                    mode="inline"
                    theme="light"
                >
                    {menuItems.map(({ key, link, title, icon }) => (
                        <Menu.Item
                            key={key}
                            icon={React.createElement(icon, {className:  ['main', 'schedule-delivery'].includes(key) ? 'iconMenu iconMenuAnt': 'iconMenu'})}
                        >
                            <NavLink to={link} 
                            isActive={() => locationPath === link}
                            >
                                {title}{locationPath === link ? (<i className="ant-menu-submenu-arrow"></i>) : ('')}
                            </NavLink>
                        </Menu.Item>
                    ))}
                </Menu>
        </div>
    )
}
