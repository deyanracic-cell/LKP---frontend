import React, { Fragment } from 'react'
import MainRouter from 'routers/main'
import ServicesRouter from 'routers/services'
import { HeaderApp } from 'components/LayoutApp/HeaderApp'
import { selectUserState, selectMenuFoldState } from 'selectors/layout'
import { shallowEqual, useSelector } from 'react-redux'
import { MenuContainer } from 'containers/services/menu'
import { Layout } from 'antd'
import FooterApp from 'components/LayoutApp/footer'
import './styles.css'

const { Content } = Layout

const LayoutContainer: React.FC = () => {
    const userState = useSelector(selectUserState, shallowEqual)
    const menuFoldState = useSelector(selectMenuFoldState, shallowEqual)

    return (
        <Layout>
            <HeaderApp name={userState.current_supplier.value} menuFold={menuFoldState} />
            <Layout className="site-layout-content">
                <MenuContainer />
                <Content>
                    <div className="a-content">
                        <MainRouter />
                        <ServicesRouter />.
                    </div>
                    <FooterApp />
                </Content>
            </Layout>
        </Layout>
    )
}

export default LayoutContainer
