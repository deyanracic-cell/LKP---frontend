import "../styles.css"
import { Form, Input, Spin } from "antd"
import {
    ProForm,
    ProFormDependency,
    ProFormText,
    StepsForm,
} from "@ant-design/pro-components"
import React, { memo, Suspense } from "react"
// eslint-disable-next-line import/no-extraneous-dependencies
import { PhoneOutlined } from "@ant-design/icons"

import {
    validateOnlyRussianLetter,
    validationRules,
    validatePassword,
    validateConfirmPassword,
} from "utils/validationRules"
import Fallback from "components/common/fallback"
import { ISignUpFormStepTwo } from "types"

// eslint-disable-next-line arrow-body-style
const MaskedInput = React.lazy(() => import("antd-mask-input"))

export const SignUpFormStepTwo: React.FC<ISignUpFormStepTwo> = memo((props) => {
    return (
        <Suspense fallback={<Fallback />}>
            <StepsForm.StepForm
                scrollToFirstError
                name="step2"
                title="Данные о пользователе"
                className="SignUpForm__stepForm"
            >
                <ProFormText
                    label={<p className="SignUpForm__subtitle">Должность</p>}
                    name="job"
                    rules={[
                        validationRules.required,
                        { validator: validateOnlyRussianLetter },
                    ]}
                />
                <ProForm.Group key="user">
                    <ProFormText
                        label={<p className="SignUpForm__subtitle">Фамилия</p>}
                        name="lastname"
                        rules={[
                            validationRules.required,
                            { validator: validateOnlyRussianLetter },
                        ]}
                    />
                    <ProFormText
                        label={<p className="SignUpForm__subtitle">Имя</p>}
                        name="firstname"
                        rules={[
                            validationRules.required,
                            { validator: validateOnlyRussianLetter },
                        ]}
                    />
                    <ProFormText
                        label={<p className="SignUpForm__subtitle">Отчество</p>}
                        name="surname"
                        rules={[{ validator: validateOnlyRussianLetter }]}
                    />
                </ProForm.Group>
                <ProFormText
                    name="phone"
                    label={
                        <p className="SignUpForm__subtitle">
                            Номер телефона{" "}
                            <span className="SignUpForm__subtitle_second">
                                используется при авторизации для получение кода
                            </span>
                        </p>
                    }
                    rules={[
                        {
                            required: validationRules.required.required,
                            message: "Пожалуйста, введите телефон!",
                            pattern: /^\+7 \d{3} \d{3} \d{2} \d{2}$/,
                        },
                        {
                            validator: () => {
                                if (props.phoneCheckError) {
                                    return Promise.reject(props.phoneCheckError)
                                }
                                return Promise.resolve()
                            },
                        },
                    ]}
                    fieldProps={{
                        onChange: (e) => {
                            const phone = e.target.value
                            if (phone.match(/^\+7 \d{3} \d{3} \d{2} \d{2}$/)) {
                                props.checkHandlePhone(phone)
                            }
                        },
                        suffix: props.loadingCheckPhone ? (
                            <Spin size="small" />
                        ) : null,
                    }}
                    validateStatus={props.phoneCheckError ? "error" : undefined}
                    help={props.phoneCheckError}
                >
                    <MaskedInput
                        mask="+7 000 000 00 00"
                        prefix={<PhoneOutlined rev={undefined} />}
                        onBlur={() => {}}
                        suffix={
                            props.loadingCheckPhone ? (
                                <Spin size="small" />
                            ) : null
                        }
                    />
                </ProFormText>
                <ProFormText
                    label={
                        <p className="SignUpForm__subtitle">
                            Email{" "}
                            <span className="SignUpForm__subtitle_second ">
                                используется при авторизации - логин
                            </span>
                        </p>
                    }
                    name="email"
                    fieldProps={{
                        defaultValue: "",
                        autoComplete: "off/username",
                        onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
                            props.checkHandleEmail(e.target.value)
                        },
                        suffix: props.loadingCheckEmail ? (
                            <Spin size="small" />
                        ) : null,
                    }}
                    rules={[
                        validationRules.required,
                        {
                            type: "email",
                            message: "Пожалуйста, введите корректный E-mail!",
                        },
                        {
                            validator: () => {
                                if (props.emailCheckError) {
                                    return Promise.reject(props.emailCheckError)
                                }
                                return Promise.resolve()
                            },
                        },
                    ]}
                    validateStatus={props.emailCheckError ? "error" : undefined}
                    help={props.emailCheckError}
                />
                <Form.Item hidden>
                    {/* не знаю как, но это выключило автозаполнение паролей и email */}
                    <Input.Password
                        autoComplete="new-password"
                        hidden
                        type="hidden"
                    />
                </Form.Item>
                <ProForm.Group key="password">
                    <ProFormText.Password
                        name="password"
                        label={<p className="SignUpForm__subtitle">Пароль</p>}
                        width="md"
                        fieldProps={{
                            autoComplete: "off/new-password",
                        }}
                        hasFeedback
                        rules={[
                            validationRules.required,
                            { validator: validatePassword },
                        ]}
                    />
                    <ProFormDependency name={["password"]}>
                        {({ password }) => {
                            return (
                                <ProFormText.Password
                                    name="confirmPassword"
                                    fieldProps={{
                                        autoComplete: "off/new-password",
                                    }}
                                    width="md"
                                    hasFeedback
                                    label={
                                        <p className="SignUpForm__subtitle">
                                            Подтверждение пароля
                                        </p>
                                    }
                                    rules={[
                                        validationRules.required,
                                        {
                                            validator:
                                                validateConfirmPassword(
                                                    password
                                                ),
                                        },
                                    ]}
                                />
                            )
                        }}
                    </ProFormDependency>
                </ProForm.Group>
            </StepsForm.StepForm>
        </Suspense>
    )
})
