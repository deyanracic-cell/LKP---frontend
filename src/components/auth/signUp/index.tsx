/* eslint-disable */

import { Checkbox, Col, Form, Input, Row, Spin } from "antd"
import "./styles.css"
import {
    ProForm,
    ProFormCheckbox,
    ProFormDependency,
    ProFormDigit,
    ProFormSelect,
    ProFormText,
    StepsForm,
} from "@ant-design/pro-components"
import { IUser } from "types"
import { registrationApi } from "api/registrartion/api"
import { IPartnerInfoByInnResponse } from "api/registrartion/types"
import Reaptcha from "reaptcha"
import environment from "config"
import React, { Key, useEffect, useState } from "react"
import { CONTRACT_VALUES } from "const/constants"
import { TitleModal } from "components/ui/titleModal/titleModal"

interface SignUpFormProps {
    submitRegistration(values: any): Promise<boolean | void>
    searchInfoByInn(inn: string): void
    user: IUser
    formMapRef: React.MutableRefObject<React.MutableRefObject<any>[]>
    loading: boolean
    setLoading(loading: boolean): any
    infoByInn: IPartnerInfoByInnResponse | undefined
    reCapthca: boolean
    setReCapthca(reCapthca: boolean): any
    captchaRef: React.LegacyRef<Reaptcha> | undefined
}

interface IService {
    label: React.ReactNode
    value: string
}

export const SignUpForm: React.FC<SignUpFormProps> = (props) => {
    const { data: typeValues, isFetching: loadingTypeValues } =
        registrationApi.endpoints.getPartnerTypes.useQuery()
    const { data: waresGroup, isFetching: loadingWaresGroup } =
        registrationApi.endpoints.getWaresGroups.useQuery()
    const { data: services, isFetching: loadingServices } =
        registrationApi.endpoints.getServices.useQuery()

    const [filteredServices, setFilteredServices] = useState<IService[]>([])
    const [selectedType, setSelectedType] = useState<string | undefined>(
        undefined
    )

    const handleTypeChange = (value: string) => {
        setSelectedType(value)
    }

    const renameButton = (key: Key | null, name: string) => {
        switch (key) {
            case "next":
                return "Далее"
            case "pre":
                return "Назад"
            case "submit":
                return "Зарегистрировать"
            default:
                return name
        }
    }

    useEffect(() => {
        if (selectedType) {
            const filtered =
                selectedType === "outsourcing"
                    ? services?.filter((s) => s.value === "outsourcing")
                    : services?.filter((s) => s.value !== "outsourcing")
            setFilteredServices(filtered || [])
            props.formMapRef.current[2]?.current.setFieldsValue({
                services: [],
            }) // сбрасываем форму после смены типа компании
        }
    }, [selectedType])

    return (
        <div className="sign-up-form SignUpForm">
            {/* <h3 className="main-label">Регистрация контрагента</h3> */}
            <TitleModal text="Регистрация контрагента" />
            <Spin
                spinning={
                    props.loading ||
                    loadingTypeValues ||
                    loadingServices ||
                    loadingWaresGroup
                }
            >
                <StepsForm
                    formMapRef={props.formMapRef}
                    onFinish={(values) => {
                        return props.submitRegistration(values)
                        // return Promise.resolve(true);
                    }}
                    submitter={{
                        render: (_, dom) => {
                            return React.Children.map(dom, (child, i) =>
                                React.cloneElement(child, {
                                    className: "SignUpForm__btn BaseButton",
                                    children: renameButton(
                                        child.key,
                                        child.props.children
                                    ),
                                })
                            )
                        },
                    }}
                >
                    <StepsForm.StepForm name="step1" title="Данные о компании">
                        <ProFormSelect
                            label={
                                <p className="SignUpForm__subtitle">
                                    Тип компании
                                </p>
                            }
                            name={"type"}
                            rules={[{ required: true }]}
                            options={typeValues}
                            params={undefined}
                            debounceTime={undefined}
                            request={undefined}
                            valueEnum={undefined}
                            onChange={handleTypeChange}
                        />
                        <ProFormSelect
                            label={
                                <p className="SignUpForm__subtitle">
                                    У вас уже есть действующий договор поставки
                                    с торговой сетью Самбери/Раз-Два/Близкий
                                </p>
                            }
                            name={"contract"}
                            options={CONTRACT_VALUES}
                            rules={[{ required: true }]}
                            params={undefined}
                            debounceTime={undefined}
                            request={undefined}
                            valueEnum={undefined}
                        />
                        <ProFormDigit
                            label={<p className="SignUpForm__subtitle">ИНН</p>}
                            name={"inn"}
                            // width="md"
                            //   validateTrigger="onBlur"
                            rules={[
                                {
                                    required: true,
                                    validator: (_, value: number | string) => {
                                        // const [name, name1, name2] = value || [];
                                        value = value.toString()
                                        if (/[^0-9]/.test(value)) {
                                            return Promise.reject(
                                                new Error(
                                                    "ИНН может состоять только из цифр"
                                                )
                                            )
                                        }
                                        if (value.length !== 10) {
                                            // throw new Error("ИНН может состоять только из 10 цифр");
                                            return Promise.reject(
                                                new Error(
                                                    "ИНН может состоять только из 10 цифр"
                                                )
                                            )
                                        }
                                        const checkDigit = function (
                                            inn: any,
                                            coefficients: number[]
                                        ) {
                                            let n = 0
                                            for (var i in coefficients) {
                                                n += coefficients[i] * inn[i]
                                            }
                                            return (n % 11) % 10
                                        }
                                        const n10 = checkDigit(
                                            value,
                                            [2, 4, 10, 3, 5, 9, 4, 6, 8]
                                        )
                                        if (n10 !== parseInt(value[9])) {
                                            return Promise.reject(
                                                new Error(
                                                    "Неправильное контрольное число"
                                                )
                                            )
                                        }
                                        props.searchInfoByInn(value)
                                        return Promise.resolve()
                                    },
                                },
                            ]}
                        />
                        <ProFormText
                            label={
                                <p className="SignUpForm__subtitle">
                                    Наименование компании
                                </p>
                            }
                            name={"name"}
                            rules={[{ required: true }]}
                        />
                        <ProFormText
                            label={
                                <p className="SignUpForm__subtitle">
                                    Адрес компании
                                </p>
                            }
                            name={"address"}
                            rules={[{ required: true }]}
                        />
                    </StepsForm.StepForm>

                    <StepsForm.StepForm
                        name="step2"
                        title={"Данные о пользователе"}
                    >
                        <ProFormText
                            label={
                                <p className="SignUpForm__subtitle">
                                    Должность
                                </p>
                            }
                            name={"job"}
                            rules={[{ required: true }]}
                        />
                        <ProForm.Group key="user">
                            <ProFormText
                                label={
                                    <p className="SignUpForm__subtitle">
                                        Фамилия
                                    </p>
                                }
                                name={"lastname"}
                                rules={[{ required: true }]}
                            />
                            <ProFormText
                                label={
                                    <p className="SignUpForm__subtitle">Имя</p>
                                }
                                name={"firstname"}
                                rules={[{ required: true }]}
                            />
                            <ProFormText
                                label={
                                    <p className="SignUpForm__subtitle">
                                        Отчество
                                    </p>
                                }
                                name={"surname"}
                            />
                        </ProForm.Group>
                        <ProFormText
                            label={
                                <p className="SignUpForm__subtitle">
                                    Номер телефона{" "}
                                    <span className="SignUpForm__subtitle_second">
                                        используется при авторизации для
                                        получение кода
                                    </span>
                                </p>
                            }
                            name={"phone"}
                            rules={[
                                {
                                    required: true,
                                    message: "Введите номер телефона",
                                },
                                {
                                    pattern: /^\d{10}/,
                                    message:
                                        "Номер телефон должен состоять из 10 цифр (без +7)",
                                },
                                {
                                    validator: (_, value: string) => {
                                        const numericValue = value.replace(
                                            /\D/g,
                                            ""
                                        )
                                        if (numericValue.length > 10) {
                                            return Promise.reject(
                                                new Error(
                                                    "Номер телефон должен состоять из 10 цифр (без +7)"
                                                )
                                            )
                                        }
                                        return Promise.resolve()
                                    },
                                },
                            ]}
                            fieldProps={{
                                maxLength: 12,
                                // formatter: (value: string) => {
                                //    const numericValue = value.replace(/\D/g, '').slice(1)
                                //     return numericValue ? `+7 ${numericValue}` : '+7'
                                // },
                                onChange: (e: any) => {
                                    const numericValue = e.target.value.replace(
                                        /\D/g,
                                        ""
                                    )
                                    e.target.value = `+7 ${numericValue.slice(
                                        0,
                                        10
                                    )}`
                                },
                                onBlur: (e: any) => {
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
                            name={"email"}
                            fieldProps={{
                                defaultValue: "",
                                autoComplete: "off/username",
                            }}
                            rules={[
                                { required: true },
                                {
                                    type: "email",
                                    message:
                                        "Пожалуйста, ведите корректный E-mail!",
                                },
                            ]}
                        />
                        <Form.Item hidden>
                            {/* не знаю как, но это выключило автозаполнение паролей и email */}
                            <Input.Password
                                autoComplete="new-password"
                                hidden
                                type="hidden"
                            ></Input.Password>
                        </Form.Item>
                        <ProForm.Group key="password">
                            <ProFormText.Password
                                name="password"
                                label={
                                    <p className="SignUpForm__subtitle">
                                        Пароль
                                    </p>
                                }
                                width={"md"}
                                fieldProps={{
                                    autoComplete: "off/new-password",
                                }}
                                hasFeedback
                                rules={[
                                    {
                                        required: true,
                                        validator: (_, value: string) => {
                                            if (!value) {
                                                return Promise.reject(
                                                    new Error("Введите пароль")
                                                )
                                            } else if (!/[A-Z]/.test(value)) {
                                                return Promise.reject(
                                                    new Error(
                                                        "Пароль должен содержать хотя бы одну заглавную букву"
                                                    )
                                                )
                                            } else if (!/[a-z]/.test(value)) {
                                                return Promise.reject(
                                                    new Error(
                                                        "Пароль должен содержать хотя бы одну строчную букву"
                                                    )
                                                )
                                            } else if (!/[0-9]/.test(value)) {
                                                return Promise.reject(
                                                    new Error(
                                                        "Пароль должен содержать хотя бы одну цифру"
                                                    )
                                                )
                                            } else if (
                                                !/[!@#$%^&*]/.test(value)
                                            ) {
                                                return Promise.reject(
                                                    new Error(
                                                        "Пароль должен содержать хотя бы один специальный символ"
                                                    )
                                                )
                                            } else if (/\s/.test(value)) {
                                                return Promise.reject(
                                                    new Error(
                                                        "Пароль не должен содержать пробелы"
                                                    )
                                                )
                                            } else if (value.length < 8) {
                                                return Promise.reject(
                                                    new Error(
                                                        "Пароль должен быть не менее 8 символов"
                                                    )
                                                )
                                            }
                                            return Promise.resolve()
                                        },
                                    },
                                ]}
                            />
                            <ProFormDependency name={["password"]}>
                                {({ password }) => (
                                    <ProFormText.Password
                                        name="confirmPassword"
                                        fieldProps={{
                                            autoComplete: "off/new-password",
                                        }}
                                        width={"md"}
                                        hasFeedback
                                        label={
                                            <p className="SignUpForm__subtitle">
                                                Подтверждение пароля
                                            </p>
                                        }
                                        rules={[
                                            {
                                                required: true,
                                                message: "Подтвердите пароль",
                                            },
                                            {
                                                validator: (
                                                    _,
                                                    value: string
                                                ) => {
                                                    if (
                                                        !value ||
                                                        password === value
                                                    ) {
                                                        return Promise.resolve()
                                                    }
                                                    return Promise.reject(
                                                        new Error(
                                                            "Пароли не совпадают"
                                                        )
                                                    )
                                                },
                                            },
                                        ]}
                                    />
                                )}
                            </ProFormDependency>
                        </ProForm.Group>
                    </StepsForm.StepForm>
                    <StepsForm.StepForm name="step3" title={"Дополнительно"}>
                        <ProForm.Item
                            name="waresGroup"
                            label={
                                <p className="SignUpForm__subtitle">
                                    Группы товаров поставщика
                                </p>
                            }
                            rules={[
                                {
                                    required: true,
                                    message: "Пожалуйста, укажите сервисы",
                                },
                            ]}
                        >
                            <Checkbox.Group style={{ width: "100%" }}>
                                <Row>
                                    {waresGroup?.data
                                        ?.slice()
                                        .sort((a, b) =>
                                            a.groupName.localeCompare(
                                                b.groupName
                                            )
                                        )
                                        .map((value) => (
                                            <Col key={value.groupId} span={12}>
                                                <Checkbox value={value.groupId}>
                                                    {value.groupName}
                                                </Checkbox>
                                            </Col>
                                        ))}
                                </Row>
                            </Checkbox.Group>
                        </ProForm.Item>
                        <ProForm.Item
                            name="services"
                            label={
                                <p className="SignUpForm__subtitle">
                                    Планирую работать в следующих сервисах ЛКП
                                </p>
                            }
                            rules={[
                                {
                                    required: true,
                                    message: "Пожалуйста, укажите сервисы",
                                },
                            ]}
                        >
                            <Checkbox.Group style={{ width: "100%" }}>
                                <Row>
                                    {filteredServices?.map((o) => (
                                        <Col key={o.value} span={12}>
                                            <Checkbox value={o.value}>
                                                {o.label}
                                            </Checkbox>
                                        </Col>
                                    ))}
                                </Row>
                            </Checkbox.Group>
                        </ProForm.Item>
                        <ProFormCheckbox
                            name="agreement"
                            rules={[
                                {
                                    required: true,
                                    message:
                                        "Пожалуйста, примите соглашение о обработке персональных данных",
                                },
                            ]}
                        >
                            При размещении (вводе) своих персональных данных на
                            Интернет-сайте lkp-new.samberi.com и нажатии на
                            кнопку "Регистрация" я даю своё СОГЛАСИЕ на
                            обработку своих персональных данных, указанных в
                            настоящей Анкете, и подтверждаю, что даю такое
                            согласие, действуя в своей воле и своем интересе
                        </ProFormCheckbox>
                        <div className="captcha">
                            <Reaptcha
                                ref={props.captchaRef}
                                sitekey={environment.default.SITE_KEY}
                                onVerify={() => props.setReCapthca(true)}
                                onRender={() => props.setLoading(false)}
                                // size="invisible"
                            />
                        </div>
                    </StepsForm.StepForm>
                </StepsForm>
            </Spin>

            {/* <Form.Item>
        <Space>
          или
          <NavLink to={"/login"}>Авторизация</NavLink>
        </Space>
      </Form.Item> */}
        </div>
    )
}
