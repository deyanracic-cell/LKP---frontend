import React, { Fragment }  from 'react'
import { Carousel, Typography } from 'antd'

import MainRouter from 'routers/main'
import ServicesRouter from 'routers/services'
import { HeaderApp } from 'components/LayoutApp/HeaderApp'
import { selectUserState, selectMenuFoldState } from 'selectors/layout'
import { shallowEqual, useSelector } from 'react-redux'
import { MenuContainer } from 'containers/services/menu'
import { ModalLegitimacy } from 'containers/services/legitimacy'
import { Layout } from 'antd'
import FooterApp from 'components/LayoutApp/footer'
import './styles.css'
import 'components/main/banners/styles.css'
import { MARGIN_MAIN } from 'const/constants'

const { Content } = Layout
const { Title, Link, Text } = Typography

const LayoutContainer: React.FC = () => {
    const userState = useSelector(selectUserState, shallowEqual)
    const menuFoldState = useSelector(selectMenuFoldState, shallowEqual)

    return (
        <Layout>
            <HeaderApp name={userState.currentSupplier.value} menuFold={menuFoldState} />
            <Layout className="site-layout-content">
                <MenuContainer />
                <Content>
                    <div className="a-content">
                        {userState && userState.needChkLegitimacy === true ?
                            <div><ModalLegitimacy/>
                            
                            {/* <div  style={{ margin: MARGIN_MAIN}} className="banner">
                                <Carousel>
                                        <div className="banner">
                                            <Title
                                                type="secondary"
                                                level={4}
                                                className="banner-title"
                                                style={{ color: 'black' }}
                                            >
                                                Юридическая легитимность
                                            </Title>
                                            <div className="banner-container">
                                                <Fragment>
                                                    <div>Для работы с порталом необходимо подтвердить Юридическую легитимность</div>
                                                </Fragment>                            
                                            </div>
                                        </div>
                                </Carousel>
                            </div> */}
        
                            </div>                        
                            :
                            ''
                        }
                            <div>
                            <MainRouter />
                            <ServicesRouter /></div>
                    </div>
                    <FooterApp />
                </Content>
            </Layout>
        </Layout>
    )
}

export default LayoutContainer
