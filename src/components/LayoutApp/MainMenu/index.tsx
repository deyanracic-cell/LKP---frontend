import React, {useState} from 'react'
import {Menu, Button, Layout} from "antd";
import {NavLink} from "react-router-dom";

import {
    MenuUnfoldOutlined,
    MenuFoldOutlined,
    BarsOutlined,
    CarOutlined,
} from '@ant-design/icons';

const {Sider} = Layout;

export function MainMenu(props: any) {

    const [collapsed, setCollapsed] = useState(false);

    return (
        <Sider
            theme='light'
            collapsed={collapsed}
            width='215'
        >
            <div style={{width: 180}}>
                <Button type="primary" onClick={() => {setCollapsed(!collapsed)}} style={{marginBottom: 16}}>
                    {React.createElement(collapsed ? MenuUnfoldOutlined : MenuFoldOutlined)}
                </Button>
                <Menu
                    defaultSelectedKeys={['1']}
                    defaultOpenKeys={['sub1']}
                    mode="inline"
                    theme="light"
                    inlineCollapsed={collapsed}
                >
                    <Menu.Item key="1" icon={<BarsOutlined />}>
                        <NavLink to="/supplier-tasks">
                            Мои задачи
                        </NavLink>
                    </Menu.Item>
                    <Menu.Item key="2" icon={<CarOutlined />}>
                        <NavLink to="/undersupply">
                            Недопоставки
                        </NavLink>
                    </Menu.Item>
                    {/* <Menu.Item key="3" icon={<DollarOutlined/>}>
                        Прайс-лист
                    </Menu.Item>
                    <Menu.Item key="4" icon={<ShoppingCartOutlined />}>
                        Номенклатура
                    </Menu.Item>
                    <Menu.Item key="5" icon={<PieChartOutlined/>}>
                        Диспетчер документов
                    </Menu.Item>
                    <Menu.Item key="6" icon={<PieChartOutlined/>}>
                        Мерчендайзеры
                    </Menu.Item> */}
                </Menu>
            </div>
       </Sider>
    )
}