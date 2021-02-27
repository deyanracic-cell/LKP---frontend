import React from 'react'
import { Layout } from 'antd'
import ServicesRouter from 'routers/services'
import { MenuContainer } from 'containers/services/menu'
import { Content } from 'antd/lib/layout/layout'
import './styles.css'

export const ServicesContainer: React.FC = () => {
    return (
        <Layout>
            <MenuContainer />

            <Content className="services-layout-content">
                <ServicesRouter />
            </Content>
        </Layout>
    )
}
