import React from 'react'
import { Col, Row, Button } from 'antd'
import { ILoginProps } from 'types'
import { NavLink } from 'react-router-dom'
import { Avatar, Menu, Dropdown } from 'antd'
import {
    UserOutlined,
    MenuUnfoldOutlined,
    MenuFoldOutlined,
    ExportOutlined,
    ImportOutlined,
    CaretDownOutlined,
} from '@ant-design/icons'
import './styles.css'
import { selectSupplierWithIdState } from 'selectors'

export const HeaderLogin: React.FC<ILoginProps> = (props) => {
    const supplierOnClick = ({ key }: { key: string }) => {
        props.editSupplier(selectSupplierWithIdState(props.user, key))
    }

    const supplierList = (
        <Menu
            onClick={supplierOnClick}
            items={props.user.suppliers.map(({ id, value }) => ({
                label: value,
                key: id,
            }))}
        />
    )

    return (
        <Row className="siderHeader">
            <Col className="loginContainer" flex={'none'}>
                <Row className="login">
                    <Col span={4} style={{ marginTop: '15px' }}>
                        <Avatar
                            style={{ backgroundColor: '#d0e6f0' }}
                            icon={<UserOutlined rev={undefined} />}
                            src={props.user.avatar}
                        ></Avatar>
                    </Col>
                    <Col span={16} className="user">
                        {props.user.login ? (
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
                                <Dropdown overlay={supplierList}>
                                    <div className="subtitle">
                                        <span>
                                            {props.user.currentSupplier.value}{' '}
                                            <CaretDownOutlined
                                                rev={undefined}
                                            />
                                        </span>
                                    </div>
                                </Dropdown>
                            </div>
                        ) : (
                            <div className="header-login">
                                <span>{!props.menuFold ? 'Войти' : ''}</span>
                                <NavLink
                                    className="link-logout"
                                    to={'/login'}
                                    title="Авторизация в ЛКП"
                                >
                                    {React.createElement(ImportOutlined)}
                                </NavLink>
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
            </Col>
        </Row>
    )
}
