import React from 'react'
import { Layout } from 'antd'
import MainRouter from 'router'
import MenuContainer from 'containers/layout/menu'
import { HeaderApp } from 'components/LayoutApp/HeaderApp'
import { selectUserState } from "selectors/layout"
import { shallowEqual, useSelector } from 'react-redux'
import { Content } from 'antd/lib/layout/layout'
import './styles.css'


const LayoutContainer: React.FC = () => {
    const userState = useSelector(selectUserState, shallowEqual)

    return (
            <Layout>
                <HeaderApp name = {userState.current_supplier.value}/>
                <Layout>
                    <MenuContainer />
                    <Content>
                        <div className='site-layout-content'>
                            <MainRouter />
                        </div>
                    </Content>
                </Layout>

                {/*<Footer className='footer'>©Самбери 2021</Footer>*/}
            </Layout>
        )
}

export default LayoutContainer