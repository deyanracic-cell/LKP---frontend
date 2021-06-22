import React from 'react'
import { Button, Col, Row } from 'antd'
import { ILoginProps } from 'types'
import { NavLink } from 'react-router-dom'
import { Avatar } from 'antd'
import { UserOutlined } from '@ant-design/icons'
import exit from 'assets/images/exit.svg'
import 'exit.svg'
import './styles.css'
//test
export const HeaderLogin: React.FC<ILoginProps> = (props) => {
    return (
        <Row className="login">
            <Col className="avatar" flex="none">
                <Avatar
                    style={{ backgroundColor: '#d0e6f0' }}
                    icon={<UserOutlined />}
                    src={props.user.avatar}
                ></Avatar>
            </Col>
            <Col flex="none">
                {props.user.login ? (
                    <div className="user">
                        {props.user.name}

                        <img
                            src={exit}
                            alt=""
                            onClick={props.logout}
                            title="Выйти"
                        />
                    </div>
                ) : (
                    <NavLink
                        className="font-smaller user"
                        to={'/login'}
                        title="Авторизация в ЛКП"
                    >
                        Войти
                    </NavLink>
                )}
            </Col>
        </Row>
    )
}
