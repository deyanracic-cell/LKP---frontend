/* eslint-disable */

import { Form, Button, Row, Spin } from "antd"
import { PhoneOutlined } from "@ant-design/icons"
import { ISendSms } from "types/auth"
import ReactCodeInput from "react-code-input"
import { IUser, IConfirmSms } from "types"
import "./styles.css"
import { MaskedInput } from "antd-mask-input"
import { openNotification } from "modules/common"
import { BaseButton } from "components/ui/BaseButton/BaseButton"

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
        values.login = props.user.unauth.login ? props.user.unauth.login : ""
        if ("code" in values) {
            values.code = props.code
            values.phone = props.user.unauth.phone
            props.confirm(values)
        } else {
            values.phone = values.phone.replace(/[^\d]/g, "") //в строке телефон  оставим только цифры
            props.submit(values)
        }
    }

    const onFinishFailed = (errorInfo: any) => {
        openNotification(
            "error",
            "Авторизация",
            "Ошибка при авторизации: " + errorInfo
        )
    }
    const replaceNumbers = (str: string) => {
        let count = 0
        let matches = [2, 3, 4, 5, 6, 7]
        return str.replace(/\d/g, (d: any) =>
            matches.includes(++count) ? "*" : d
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
            className="PhoneForm"
            onFinish={onFinish}
            onFinishFailed={onFinishFailed}
        >
            <h3 className="PhoneForm__title">SMS-Авторизация</h3>
            {props.user && props.user.unauth.phone ? (
                // так не работало  из-за  defaultValue  постоянно обновлялся компонент во время ввода кода и падал
                // <InputMask mask="+7 999 999 99 99" disabled defaultValue={props.user.unauth.phone ? props.user.unauth.phone : ""} >
                //     {(inputProps: any) => <Input  value={props.user.unauth.phone} {...inputProps} disabled prefix={<PhoneOutlined className="site-form-item-icon" />} placeholder="Телефон"/>}
                // </InputMask>
                <p className="PhoneForm__subtitle">
                    Введите код, который мы направили вам на телефон
                    <br />
                    {replaceNumbers(props.user.unauth.phone)}
                </p>
            ) : (
                <Form.Item
                    className="PhoneForm__number"
                    name="phone"
                    rules={[
                        {
                            required: true,
                            message: "Пожалуйста, введите телефон!",
                            pattern: new RegExp(
                                "^\\+7 \\d{3} \\d{3} \\d{2} \\d{2}$"
                            ),
                        },
                    ]}
                >
                    <MaskedInput
                        mask={"+7 000 000 00 00"}
                        prefix={<PhoneOutlined rev={undefined} />}
                    />
                </Form.Item>
            )}

            {props.user && props.user.unauth.smsWasSend ? (
                <Form.Item
                    name="code"
                    rules={[
                        {
                            required: false,
                            message: "Пожалуйста, введите код!",
                        },
                    ]}
                >
                    <div className="PhoneForm__code">
                        <Spin size="large" spinning={props.loading}>
                            {!props.loading ? (
                                <ReactCodeInput
                                    name="reactCode"
                                    inputMode="numeric"
                                    fields={4}
                                    onChange={(e) => props.setCode(e)}
                                />
                            ) : (
                                ""
                            )}
                        </Spin>
                        {props.time > 0 && props.timerOn ? (
                            <span className="counter">
                                Выслать код через {props.timeCount}
                            </span>
                        ) : (
                            <Button
                                className="PhoneForm__new-code"
                                type="link"
                                onClick={() => {
                                    reSendSms()
                                }}
                            >
                                Получить новый код
                            </Button>
                        )}
                    </div>
                </Form.Item>
            ) : (
                ""
            )}

            <Form.Item className="PhoneForm__container-submit">
                <BaseButton text="Подтвердить" type="submit" width={250} />
            </Form.Item>
        </Form>
    )
}
