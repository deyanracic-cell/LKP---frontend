import React from 'react'
import { Layout, Row, Col } from 'antd'
import './styles.css'
import { ISupplierInfo } from 'types';
import LoginContainer from 'containers/login';


const { Header } = Layout;

export function HeaderApp(props: ISupplierInfo) {
    return (
        <Header className = 'header'
                title={ 'Личный кабиент поставщика' }>
            <div className={'logo'}>
                <img src={'logo.png'} alt='logo'/>
            </div>
            <Row>
                <Col flex = 'none'>
                    <div className='title'>
                        Личный кабинет поставщика
                    </div>
                </Col>
                <Col flex={ 8 }>
                    <div className='subtitle'>
                        {props.name}
                    </div>
                </Col>
                <Col flex = {1}>
                    <LoginContainer/>
                </Col>
            </Row>

        </Header>
    )
}