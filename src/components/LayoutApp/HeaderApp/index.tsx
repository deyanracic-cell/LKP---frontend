import React from 'react'
import { Layout, Row, Col } from 'antd'
import { ISupplierInfo } from 'types'
import LoginContainer from 'containers/login'
import MenuContainer from 'containers/layout/menu'
import './styles.css'


const { Header } = Layout

export const HeaderApp: React.FC<ISupplierInfo> = (props: ISupplierInfo) => {
    return (
        <Header className = 'header'
            title={ 'Личный кабиент поставщика' }>
            <div className='logo'>
                <img src='logo.png' alt='logo'/>
            </div>
            <Row>
                <Col flex = 'none'>
                    <div className='title'>
                        Личный кабинет поставщика
                    </div>
                </Col>
                <Col flex={ 1 }>
                    <div className='subtitle'>
                        {props.name}
                    </div>
                </Col>

                <Col flex={ 2 }>
                    <MenuContainer />
                </Col>
                   
                <Col flex = 'none'>
                    <LoginContainer/>
                </Col>
            </Row>  
        </Header>
    )
}