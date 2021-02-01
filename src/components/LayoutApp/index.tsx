import React from 'react'
import { Layout } from 'antd'
import MainRouter from 'router';
import './styles.css'
import { MainMenu } from 'components/LayoutApp/MainMenu';
import { HeaderApp } from 'components/LayoutApp/HeaderApp';
import { ILayout } from 'types';

const { Content } = Layout;

export function LayoutApp(props: ILayout) {
    return (
        <Layout>
            <HeaderApp name = {props.supplierInfo.name}/>
            
            <Layout>
                <MainMenu/>
                <Content>
                    <div className="site-layout-content">
                        <MainRouter {...props} />
                    </div>
                </Content>
            </Layout>

            {/*<Footer className="footer">©Самбери 2021</Footer>*/}
        </Layout>
    )
}