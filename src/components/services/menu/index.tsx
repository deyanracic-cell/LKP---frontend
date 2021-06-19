import React, { useState } from 'react'
import { Menu, Button, Layout } from 'antd'
import { NavLink } from 'react-router-dom'
import { MenuUnfoldOutlined, MenuFoldOutlined } from '@ant-design/icons'
import { IMenu } from 'types'
import { LEFT_MENU_WIDTH } from 'const/constants'
import './styles.css'

const { Sider } = Layout

export const ServicesMenu: React.FC<IMenu> = (props: IMenu) => {
    const [collapsed, setCollapsed] = useState(false)
    const menuItems = props.menuItems

    return (
        <div className="services-menu">
            <Sider theme="light" collapsed={collapsed} width={LEFT_MENU_WIDTH}>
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
                >
                    {menuItems.map(({ key, link, title, icon }) => (
                        <Menu.Item
                            style={{ marginTop: '-15px' }}
                            key={key}
                            icon={React.createElement(icon)}
                        >
                            <NavLink to={link}>{title}</NavLink>
                        </Menu.Item>
                    ))}
                </Menu>
            </Sider>
        </div>
    )
}
