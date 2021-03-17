import React from 'react'
import { MainInfoContainer } from 'containers/main/info'
import { BannersContainer } from 'containers/main/banners'
import { Layout } from 'antd'
import { Content } from 'antd/lib/layout/layout'
import './styles.css'

export default function MainPage() {
    return (
        <Layout>
            <Content className="main-layout-content">
                <MainInfoContainer />
                <BannersContainer></BannersContainer>
            </Content>
        </Layout>
    )
}
