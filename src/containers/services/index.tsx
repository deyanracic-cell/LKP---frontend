import React from 'react'
import { Layout } from 'antd'
import ServicesRouter from 'routers/services'
import { MenuContainer } from 'containers/services/menu'
import { Content } from 'antd/lib/layout/layout'
import './styles.css'
import PenaltyRegistryContainer from './undersupply/penaltyRegistry'

export const ServicesContainer: React.FC = () => {
    return (
        <Layout>
            <MenuContainer />

            <Content className="services-layout-content">
                <ServicesRouter />
                <PenaltyRegistryContainer />
            </Content>
        </Layout>
    )
}
