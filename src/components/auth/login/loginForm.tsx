import { Form, Input, Button, Checkbox, notification } from 'antd'
import { UserOutlined, LockOutlined } from '@ant-design/icons'
import { ILogin } from 'types/handlers/ILogin'
import './styles.css'
import React from 'react'

interface ILoginFormProps{
    handleSubmit(values: ILogin): void,
    handleError(error: any): void,
}
const openNotification = (type: string, message: string, description: string) => {
        // @ts-ignore
        notification[type]({
            message: message,
            description: description,
        })
    }
export default function LoginForm(props: ILoginFormProps) {

    const onFinish = (values: any) => {
        props.handleSubmit(values)
        openNotification('success',
                        'Авторизация',
                        'Залогинились с параметрами: ' + JSON.stringify(values))                       
    }

    const onFinishFailed = (errorInfo: any) => {
        openNotification('error',
                        'Авторизация',
                        'Ошибка при авторизации: ' + errorInfo)
    }

    return (
        <Form
            name="loginForm"
            className="login-form"
            initialValues={{ remember: true }}
            onFinish={onFinish}
            onFinishFailed={onFinishFailed}>

            <h3 className="main-label">Авторизация</h3>
            <Form.Item
                name="login"
                rules={[{ required: true, message: 'Пожалуйста, введите пользователя!' }]}
            >
                <Input prefix={<UserOutlined className="site-form-item-icon" />} placeholder="Пользователь" />
            </Form.Item>
            <Form.Item
                name="password"
                rules={[{ required: true, message: 'Пожалуйста, введите пароль!' }]}
                >
                <Input
                    prefix={<LockOutlined className="site-form-item-icon" />}
                    type="password"
                    placeholder="Пароль"
                />
            </Form.Item>
            <Form.Item>
                <Form.Item name="remember" valuePropName="checked" noStyle>
                    <Checkbox>Запомнить меня</Checkbox>
                </Form.Item>
            </Form.Item>

            <Form.Item>
                <Button type="primary" htmlType="submit" className="login-form-button">
                    Войти
                </Button>
            </Form.Item>
        </Form>
    )
}