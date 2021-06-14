import React from 'react'
import { Layout } from 'antd'
import MainRouter from 'routers/main'
import ServicesRouter from 'routers/services'
import { HeaderApp } from 'components/LayoutApp/HeaderApp'
import { selectUserState } from 'selectors/layout'
import { shallowEqual, useSelector } from 'react-redux'
import { Content } from 'antd/lib/layout/layout'
import './styles.css'
import { MenuContainer } from 'containers/services/menu'

const LayoutContainer: React.FC = () => {
    const userState = useSelector(selectUserState, shallowEqual)

    return (
        <Layout className="site-layout-content">
            <HeaderApp name={userState.current_supplier.value} />
            <Layout className="site-layout-content">
                <MenuContainer />
                <Content>
                    <MainRouter />
                    <ServicesRouter />
                </Content>
            </Layout>
            {/* <Footer className='footer'>©Самбери 2021</Footer> */}
        </Layout>
    )
}

export default LayoutContainer
