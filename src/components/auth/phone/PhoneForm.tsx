import { Form, Button, Row, Spin } from 'antd'
import { PhoneOutlined } from '@ant-design/icons'
import { ISendSms } from 'types/auth'
import ReactCodeInput from 'react-code-input'
import { IUser, IConfirmSms } from 'types'
import './styles.css'
import { MaskedInput } from 'antd-mask-input'
import { openNotification } from 'modules/common'

interface PhoneFormProps {
    submit(values: ISendSms): void
    confirm(values: IConfirmSms): void
    handleError(error: any): void
    user: IUser
    code: any
    setCode: any
    loading: boolean
    time: number
    setTime: any
    timerOn: boolean
    setTimerOn: any
    timeCount: string
}

export const PhoneForm: React.FC<PhoneFormProps> = (props) => {
    const onFinish = (values: any) => {
        values.login = props.user.unauth.login ? props.user.unauth.login : ''
        if ('code' in values) {
            values.code = props.code
            values.phone = props.user.unauth.phone
            props.confirm(values)
        } else {
            values.phone = values.phone.replace(/[^\d]/g, '') //в строке телефон  оставим только цифры
            props.submit(values)
        }
    }

    const onFinishFailed = (errorInfo: any) => {
        openNotification(
            'error',
            'Авторизация',
            'Ошибка при авторизации: ' + errorInfo
        )
    }
    const replaceNumbers = (str: string) => {
        let count = 0
        let matches = [2, 3, 4, 5, 6, 7]
        return str.replace(/\d/g, (d: any) =>
            matches.includes(++count) ? '*' : d
        )
    }
    const reSendSms = () => {
        if (props.user.unauth.phone && props.user.unauth.login) {
            props.submit({
                phone: props.user.unauth.phone,
                login: props.user.unauth.login,
            })
            props.setTimerOn(true)
        }
    }

    return (
        <Form
            name="loginForm"
            className="login-form"
            onFinish={onFinish}
            onFinishFailed={onFinishFailed}
        >
            <h3 className="main-label">SMS-Авторизация</h3>
            {props.user && props.user.unauth.phone ? (
                // так не работало  из-за  defaultValue  постоянно обновлялся компонент во время ввода кода и падал
                // <InputMask mask="+7 999 999 99 99" disabled defaultValue={props.user.unauth.phone ? props.user.unauth.phone : ""} >
                //     {(inputProps: any) => <Input  value={props.user.unauth.phone} {...inputProps} disabled prefix={<PhoneOutlined className="site-form-item-icon" />} placeholder="Телефон"/>}
                // </InputMask>
                <Row>
                    Введите код, который мы направили вам на телефон +7
                    {replaceNumbers(props.user.unauth.phone)}
                </Row>
            ) : (
                <Form.Item
                    name="phone"
                    rules={[
                        {
                            required: true,
                            message: 'Пожалуйста, введите телефон!',
                            pattern: new RegExp(
                                '^\\+7 \\d{3} \\d{3} \\d{2} \\d{2}$'
                            ),
                        },
                    ]}
                >
                    <MaskedInput
                        mask={'+7 000 000 00 00'}
                        prefix={<PhoneOutlined rev={undefined} />}
                    />
                    {/* <InputMask mask="+7 999 999 99 99">
                        {(inputProps: any) => <Input  {...inputProps}  prefix={<PhoneOutlined className="site-form-item-icon" />} placeholder="Телефон"/>}
                    </InputMask> */}
                </Form.Item>
            )}

            {props.user && props.user.unauth.smsWasSend ? (
                <Form.Item
                    name="code"
                    rules={[
                        {
                            required: false,
                            message: 'Пожалуйста, введите код!',
                        },
                    ]}
                >
                    <>
                    <br />
                    <Spin size="large" spinning={props.loading}>
                        {!props.loading ? (
                            <ReactCodeInput
                                name="reactCode"
                                inputMode="numeric"
                                fields={4}
                                onChange={(e) => props.setCode(e)}
                            />
                        ) : (
                            ''
                        )}
                    </Spin>
                    <br />
                    {props.time > 0 && props.timerOn ? (
                        <span className="counter">
                            Выслать код через {props.timeCount}
                        </span>
                    ) : (
                        <span>
                            <Button
                                type="link"
                                onClick={() => {
                                    reSendSms()
                                }}
                            >
                                {' '}
                                Получить новый код
                            </Button>{' '}
                        </span>
                    )}
                    </>
                </Form.Item>
            ) : (
                ''
            )}

            <Form.Item>
                <Button
                    type="primary"
                    htmlType="submit"
                    className="login-form-button"
                >
                    Подтвердить
                </Button>
            </Form.Item>
        </Form>
    )
}
