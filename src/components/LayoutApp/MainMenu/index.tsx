import React, {useState} from 'react'
import {Menu, Button, Layout} from 'antd'
import {NavLink} from 'react-router-dom'
import {
    MenuUnfoldOutlined,
    MenuFoldOutlined
} from '@ant-design/icons'
import { IMenu } from 'types'

const {Sider} = Layout

export function MainMenu(props: IMenu) {

    const [collapsed, setCollapsed] = useState(false)
    const menuItems = props.menuItems

    return (
        <Sider
            theme='light'
            collapsed={collapsed}
            width='170'
        >
            <div style={{width: 170}}>
                <Button type='primary' onClick={() => {setCollapsed(!collapsed)}}>
                    {React.createElement(collapsed ? MenuUnfoldOutlined : MenuFoldOutlined)}
                </Button>
                <Menu
                    defaultSelectedKeys={[props.selectedKeys]}
                    mode ='inline' 
                    theme='light'
                    inlineCollapsed={collapsed}
                >                     
                    {menuItems.map(({ key, link, title, icon }) => (
                        <Menu.Item key={key} icon={React.createElement(icon)}>
                        <NavLink to={link}>
                            {title}
                        </NavLink>
                        </Menu.Item> 
                    ))}        
                </Menu>
            </div>
       </Sider>
    )
}