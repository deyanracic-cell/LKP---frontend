import React from 'react'
import ServicesRouter from 'routers/services'
import { Layout } from 'antd'
import { MenuContainer } from 'containers/services/menu'
import { Content } from 'antd/lib/layout/layout'
import './styles.css'

export default function ServicesPage() {
    return (
        <Layout>
            <MenuContainer />

            <Content className="services-layout-content">
                <ServicesRouter />
            </Content>
        </Layout>
    )
}
