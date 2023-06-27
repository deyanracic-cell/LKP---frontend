import { Form, Input, Button, Checkbox } from 'antd'
import {
    UserOutlined,
    LockOutlined,
    EyeInvisibleOutlined,
    EyeTwoTone,
} from '@ant-design/icons'
import { CheckLogin, ILogin } from 'types/handlers/ILogin'
import { IUser } from 'types'
import { openNotification } from 'modules/common'

interface CheckLoginFormProps {
    checkLogin(values: CheckLogin): void
    signIn(values: ILogin): void
    handleError(error: any): void
    user: IUser
}

export const CheckLoginForm: React.FC<CheckLoginFormProps> = (props) => {
    const onFinish = (values: any) => {
        if ('password' in values) {
            props.signIn(values)
        } else {
            props.checkLogin(values)
        }
    }

    const onFinishFailed = (errorInfo: any) => {
        openNotification(
            'error',
            'Авторизация',
            'Ошибка при авторизации: ' + errorInfo
        )
    }

    return (
        <Form
            name="loginForm"
            className="login-form"
            initialValues={{ remember: true }}
            onFinish={onFinish}
            onFinishFailed={onFinishFailed}
        >
            <h3 className="main-label">Авторизация</h3>
            <Form.Item
                name="login"
                rules={[
                    {
                        required: true,
                        message: 'Пожалуйста, введите пользователя!',
                    },
                ]}
            >
                <Input
                    prefix={
                        <UserOutlined
                            className="site-form-item-icon"
                            rev={undefined}
                        />
                    }
                    placeholder="Email / Логин"
                    autoComplete="username"
                    value={
                        props.user && props.user.login ? props.user.login : ''
                    }
                    disabled={props.user && props.user.login ? true : false}
                />
            </Form.Item>
            {props.user &&
            props.user.unauth.login &&
            props.user.unauth.showPassword ? (
                <Form.Item
                    name="password"
                    rules={[
                        {
                            required: true,
                            message: 'Пожалуйста, введите пароль!',
                        },
                    ]}
                >
                    <Input.Password
                        prefix={
                            <LockOutlined
                                className="site-form-item-icon"
                                rev={undefined}
                            />
                        }
                        autoComplete="current-password"
                        // type="password"
                        placeholder="Пароль"
                        iconRender={(visible) =>
                            visible ? (
                                <EyeTwoTone rev={undefined} />
                            ) : (
                                <EyeInvisibleOutlined rev={undefined} />
                            )
                        }
                    />
                </Form.Item>
            ) : (
                ''
            )}

            <Form.Item>
                <Form.Item
                    name="remember"
                    valuePropName="checked"
                    style={{ textAlign: 'left' }}
                >
                    <Checkbox>Запомнить меня</Checkbox>
                </Form.Item>
            </Form.Item>

            <Form.Item>
                <Button
                    type="primary"
                    htmlType="submit"
                    className="login-form-button"
                >
                    Далее
                </Button>
            </Form.Item>
        </Form>
    )
}
