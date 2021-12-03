import React from 'react'
import { Menu, Layout } from 'antd'
import { NavLink } from 'react-router-dom'
import { IMenu } from 'types'
import { LEFT_MENU_WIDTH, LEFT_MENU_COLLAPSED_WIDTH } from 'const/constants'
import './styles.css'

const { Sider } = Layout

export const ServicesMenu: React.FC<IMenu> = (props: IMenu) => {
    const menuItems = props.menuItems
    const collapsed = props.menuFold
    const locationPath = props.pathname
    return (
        <div className={collapsed ? ("services-menu collapsed") : ("services-menu")}>
            <div className="hr-line"></div>
            <Sider theme="light" collapsed={collapsed} width={LEFT_MENU_WIDTH} collapsedWidth={LEFT_MENU_COLLAPSED_WIDTH}>
                <Menu
                    selectedKeys={[props.selectedKeys]}
                    mode="inline"
                    theme="light"
                >
                    {menuItems.map(({ key, link, title, icon }) => (
                        <Menu.Item
                            key={key}
                            icon={React.createElement(icon)}
                        >
                            <NavLink to={link} 
                            isActive={() => locationPath === link}
                            >
                                {title}{locationPath === link ? (<i className="ant-menu-submenu-arrow"></i>) : ('')}
                            </NavLink>
                        </Menu.Item>
                    ))}
                </Menu>
            </Sider>
        </div>
    )
}
