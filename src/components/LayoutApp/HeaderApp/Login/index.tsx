import React from 'react'
import { Col, Row, Button } from 'antd'
import { ILoginProps } from 'types'
import { NavLink } from 'react-router-dom'
import { Avatar } from 'antd'
import {
    UserOutlined,
    MenuUnfoldOutlined,
    MenuFoldOutlined,
    ExportOutlined,
    ImportOutlined,
} from '@ant-design/icons'
import 'exit.svg'
import './styles.css'
//t
export const HeaderLogin: React.FC<ILoginProps> = (props) => {
    return (
        <Row>
            <Row className="login">
                <Col span={4}>
                    <Avatar
                        style={{ backgroundColor: '#d0e6f0' }}
                        icon={<UserOutlined />}
                        src={props.user.avatar}
                    ></Avatar>
                </Col>
                <Col span={16} className="user">
                    {props.user.login ? (
                        <div>
                            <div>
                                <span>
                                    {!props.menuFold ? props.user.name : ''}
                                </span>
                                <NavLink
                                    className="link-logout"
                                    title="Выйти"
                                    to={'#'}
                                    onClick={props.logout}
                                >
                                    {React.createElement(ExportOutlined)}
                                </NavLink>
                                <br />

                                <span className="subtitle">
                                    {props.user.current_supplier.value}
                                </span>
                            </div>
                        </div>
                    ) : (
                        <div>
                            <div>
                                <span>{!props.menuFold ? 'Войти' : ''}</span>
                                <NavLink
                                    className="link-logout"
                                    to={'/login'}
                                    title="Авторизация в ЛКП"
                                >
                                    {React.createElement(ImportOutlined)}
                                </NavLink>
                            </div>
                        </div>
                    )}
                </Col>
                <Col span={4}>
                    <Button
                        className="collapsed-btn"
                        onClick={props.editCollapsed}
                        title={props.menuFold ? 'Развернуть' : 'Свернуть'}
                    >
                        {React.createElement(
                            props.menuFold
                                ? MenuUnfoldOutlined
                                : MenuFoldOutlined
                        )}
                    </Button>
                </Col>
            </Row>
        </Row>
    )
}
