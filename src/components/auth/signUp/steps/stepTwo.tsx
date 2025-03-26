import "../styles.css"
import { Form, Input } from "antd"
import {
    ProForm,
    ProFormDependency,
    ProFormText,
    StepsForm,
} from "@ant-design/pro-components"
import React, { memo } from "react"
import {
    validateOnlyRussianLetter,
    validatePhoneNumber,
    validationRules,
    validatePassword,
    validateConfirmPassword,
} from "utils/validationRules"

export const SignUpFormStepTwo: React.FC = memo(() => {
    return (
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
                label={
                    <p className="SignUpForm__subtitle">
                        Номер телефона{" "}
                        <span className="SignUpForm__subtitle_second">
                            используется при авторизации для получение кода
                        </span>
                    </p>
                }
                name="phone"
                rules={[
                    validationRules.required,
                    {
                        validator: validatePhoneNumber,
                    },
                ]}
                fieldProps={{
                    maxLength: 12,
                    onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
                        const numericValue = e.target.value.replace(/\D/g, "")
                        e.target.value = `+7 ${numericValue.slice(0, 10)}`
                    },
                    onBlur: (
                        e: React.FocusEvent<HTMLInputElement, Element>
                    ) => {
                        const numericValue = e.target.value
                            .replace(/\D/g, "")
                            .slice(1)
                        if (numericValue.length < 10) {
                            e.target.value = `+7 `
                        }
                    },
                }}
                normalize={(value: string) => {
                    return value ? value.replace("+7 ", "") : ""
                }}
            />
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
                }}
                rules={[
                    validationRules.required,
                    {
                        type: "email",
                        message: "Пожалуйста, ведите корректный E-mail!",
                    },
                ]}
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
                                            validateConfirmPassword(password),
                                    },
                                ]}
                            />
                        )
                    }}
                </ProFormDependency>
            </ProForm.Group>
        </StepsForm.StepForm>
    )
})
