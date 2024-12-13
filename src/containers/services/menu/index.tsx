import React from 'react'
import { shallowEqual, useSelector } from 'react-redux'
import { menuSelector } from 'selectors/layout'
import { ServicesMenu } from 'components/services/menu'
import LoginContainer from 'containers/login'
import { BACKGROUND_SECOND_COLOR, BORDER_SHADOW_MENU, LEFT_MENU_COLLAPSED_WIDTH, LEFT_MENU_WIDTH } from 'const/constants'
import { Layout } from 'antd'
import { useLocation } from 'react-router-dom'
import './styles.css'
import { FooterTechnicalSupport } from 'components/LayoutApp/footerTechnicalSupport'

const { Sider } = Layout
export const MenuContainer: React.FC = () => {
    const location = useLocation()
    const menuState = useSelector(menuSelector(location.pathname), shallowEqual)
     return (
         <Sider
             trigger={null}
             collapsed={menuState.menuFold}
             collapsible
             width={LEFT_MENU_WIDTH}
             collapsedWidth={LEFT_MENU_COLLAPSED_WIDTH}
             style={{ backgroundColor: BACKGROUND_SECOND_COLOR }}
             className="MenuContainer"
         >
             <div>
                 <LoginContainer />
                 <ServicesMenu {...menuState} />
             </div>
             <FooterTechnicalSupport menuFold={menuState.menuFold}/>
         </Sider>
     )
}
