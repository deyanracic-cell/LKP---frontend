import React from 'react'
import { shallowEqual, useSelector } from 'react-redux'
import { menuSelector } from 'selectors/layout'
import { ServicesMenu } from 'components/services/menu'
import LoginContainer from 'containers/login'
import { BORDER_SHADOW_MENU, LEFT_MENU_COLLAPSED_WIDTH, LEFT_MENU_WIDTH } from 'const/constants'
import { Layout } from 'antd'

const { Sider } = Layout
export const MenuContainer: React.FC = () => {
    const menuState = useSelector(menuSelector, shallowEqual)
     return <Sider theme="light"  trigger={null}  collapsed={menuState.menuFold}  collapsible 
            width={LEFT_MENU_WIDTH} collapsedWidth={LEFT_MENU_COLLAPSED_WIDTH} style={{boxShadow: BORDER_SHADOW_MENU}}>             
                <LoginContainer />
                <ServicesMenu {...menuState}/>
            </Sider>
}
