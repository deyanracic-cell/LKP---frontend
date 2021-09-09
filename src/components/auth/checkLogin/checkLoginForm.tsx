import { Form, Input, Button, Checkbox, notification } from 'antd'
import { UserOutlined, LockOutlined, EyeInvisibleOutlined, EyeTwoTone } from '@ant-design/icons'
import { CheckLogin, ILogin } from 'types/handlers/ILogin'
import { IUser} from 'types'
import './styles.css'
import React from 'react'

interface CheckLoginFormProps{
    checkLogin(values: CheckLogin): void,
    signIn(values: ILogin): void,
    handleError(error: any): void,
    user: IUser
}
const openNotification = (type: string, message: string, description: string) => {
    // @ts-ignore
    notification[type]({
        message: message,
        description: description,
    })
}

export default function CheckLoginForm(props: CheckLoginFormProps) {

    const onFinish = (values: any) => {
        if ('password' in values){
            props.signIn(values)  
        }
        else{
            props.checkLogin(values)   
        }                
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
                <Input prefix={<UserOutlined className="site-form-item-icon" />} placeholder="Пользователь" 
                value={props.user && props.user.login ? props.user.login : ""}
                disabled={props.user && props.user.login ? true : false}
                />
            </Form.Item>
            {props.user && props.user.unauth.login &&  props.user.unauth.show_password? 
                <Form.Item
                    name="password"
                    rules={[{ required: true, message: 'Пожалуйста, введите пароль!' }]}
                    >
                    <Input.Password
                        prefix={<LockOutlined className="site-form-item-icon" />}
                        // type="password"
                        placeholder="Пароль"
                        iconRender={visible => (visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />)}
                    />
                </Form.Item>
             : ''}
             
            <Form.Item>
                <Form.Item name="remember" valuePropName="checked" noStyle>
                    <Checkbox>Запомнить меня</Checkbox>
                </Form.Item>
            </Form.Item>

            <Form.Item>
                <Button type="primary" htmlType="submit" className="login-form-button">
                    Далее
                </Button>
            </Form.Item>
        </Form>
    )
}