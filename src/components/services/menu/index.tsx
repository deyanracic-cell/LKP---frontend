import React, { useState } from 'react'
import { Menu, Button, Layout } from 'antd'
import { NavLink } from 'react-router-dom'
import { MenuUnfoldOutlined, MenuFoldOutlined } from '@ant-design/icons'
import { IMenu } from 'types'
import './styles.css'

const { Sider } = Layout

export const ServicesMenu: React.FC<IMenu> = (props: IMenu) => {
    const [collapsed, setCollapsed] = useState(false)
    const menuItems = props.menuItems

    return (
        <Sider theme="light" collapsed={collapsed} width="160">
            <div style={{ width: 160 }}>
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
                    className="services-menu"
                    defaultSelectedKeys={[props.selectedKeys]}
                    mode="inline"
                    theme="light"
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
