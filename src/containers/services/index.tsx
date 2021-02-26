import React from 'react'
import { Layout } from 'antd'
import ServicesRouter from 'routers/services'
import MenuContainer from 'containers/services/menu'
import { selectUserState } from 'selectors/layout'
import { shallowEqual, useSelector } from 'react-redux'
import { Content } from 'antd/lib/layout/layout'
import './styles.css'

export const ServicesContainer: React.FC = () => {
    const userState = useSelector(selectUserState, shallowEqual)

    return (
        <Layout>
            <MenuContainer />

            <Content className="site-layout-content">
                Сервисы ЛКП
                <ServicesRouter />
            </Content>
        </Layout>
    )
}
