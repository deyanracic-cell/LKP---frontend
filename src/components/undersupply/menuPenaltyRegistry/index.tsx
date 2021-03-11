import { Menu } from 'antd'
import React, { Fragment } from 'react'
import { SettingOutlined } from '@ant-design/icons'
import './styles.css'

function MenuPenaltyRegistryForm(props: any) {
    return (
        <Fragment>
            <Menu
                theme="light"
                mode="horizontal"
                className="penalty-registry-menu"
            >
                <Menu.Item key="param" icon={<SettingOutlined />}>
                    Параметры
                </Menu.Item>
            </Menu>
            <a
                className="penalty-registry-undersupply-href"
                href="http://localhost:3000/services/undersupply"
            >
                Недопоставки
            </a>
        </Fragment>
    )
}

export default MenuPenaltyRegistryForm
