import React, { useState } from 'react'
import { Menu, Button, Layout } from 'antd'
import { NavLink } from 'react-router-dom'
import { MenuUnfoldOutlined, MenuFoldOutlined } from '@ant-design/icons'
import { IMenu } from 'types'
import './styles.css'
import { LAYOUT_COLOR, LEFT_MENU_WIDTH } from 'const/constants'

const { Sider } = Layout

export const ServicesMenu: React.FC<IMenu> = (props: IMenu) => {
    const [collapsed, setCollapsed] = useState(false)
    const menuItems = props.menuItems

    return (
        <Sider
            theme="light"
            collapsed={collapsed}
            width={LEFT_MENU_WIDTH}
            style={{ backgroundColor: LAYOUT_COLOR }}
        >
            <div className="services-menu">
                <Button
                    className="collapsed-btn"
                    onClick={() => {
                        setCollapsed(!collapsed)
                    }}
                >
                    {React.createElement(
                        collapsed ? MenuUnfoldOutlined : MenuFoldOutlined
                    )}
                </Button>
                <Menu
                    defaultSelectedKeys={[props.selectedKeys]}
                    mode="inline"
                    theme="light"
                    // style={{ backgroundColor: LAYOUT_COLOR }}
                >
                    {menuItems.map(({ key, link, title, icon }) => (
                        <Menu.Item key={key} icon={React.createElement(icon)}>
                            <NavLink to={link}>{title}</NavLink>
                        </Menu.Item>
                    ))}
                </Menu>
            </div>
        </Sider>
    )
}
