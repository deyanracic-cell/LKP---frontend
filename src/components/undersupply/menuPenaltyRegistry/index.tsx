import { Menu } from 'antd'
import React, { Fragment } from 'react'
import { SettingOutlined } from '@ant-design/icons'
import './styles.css'
import PenaltyRegistryParametersContainer from 'containers/services/undersupply/menuPenaltyRegistryParameters'
import { MenuPenaltyRegistryFormPropsType } from 'types'

function MenuPenaltyRegistryForm(props: MenuPenaltyRegistryFormPropsType) {
    return (
        <Fragment>
            <Menu
                theme="light"
                mode="horizontal"
                className="penalty-registry-menu"
                onClick={props.handleClick}
            >
                <Menu.Item key="param" icon={<SettingOutlined />}>
                    <PenaltyRegistryParametersContainer
                        parametersVisible={props.parametersVisible}
                        setParametersVisible={props.setParametersVisible}
                        period={props.period}
                        setPeriod={props.setPeriod}
                    />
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
