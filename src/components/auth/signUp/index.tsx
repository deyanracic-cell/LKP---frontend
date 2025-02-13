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
import { registrationApi } from "api/registrartion/api"
import Reaptcha from "reaptcha"
import environment from "config"
import React, { Key, useEffect, useState } from "react"
import { CONTRACT_VALUES } from "const/constants"
import { TitleModal } from "components/ui/titleModal/titleModal"
import { IContactErrorInfo } from "containers/auth/signUp"

interface SignUpFormProps {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    submitRegistration(values: any): Promise<boolean | void>
    searchInfoByInn(inn: string): void
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    formMapRef: React.MutableRefObject<React.MutableRefObject<any>[]>
    loading: boolean
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    setLoading(loading: boolean): any
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    setReCapthca(reCapthca: boolean): any
    captchaRef: React.LegacyRef<Reaptcha> | undefined
    contactErrorInfo: IContactErrorInfo
    checkContact: (contactValue: number) => void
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
                    ? services?.filter((s) => {
                          return s.value === "outsourcing"
                      })
                    : services?.filter((s) => {
                          return s.value !== "outsourcing"
                      })
            setFilteredServices(filtered || [])
            props.formMapRef.current[2]?.current.setFieldsValue({
                services: [],
            }) // сбрасываем форму после смены типа компании
        }
    }, [selectedType])

    return (
        <div className="sign-up-form SignUpForm">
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
                            return React.Children.map(dom, (child) => {
                                return React.cloneElement(child, {
                                    className: "SignUpForm__btn BaseButton",
                                    children: renameButton(
                                        child.key,
                                        child.props.children
                                    ),
                                    disabled: props.contactErrorInfo.visible,
                                })
                            })
                        },
                    }}
                >
                    <StepsForm.StepForm
                        name="step1"
                        title="Данные о компании"
                        className="SignUpForm__stepForm"
                    >
                        <ProFormSelect
                            label={
                                <p className="SignUpForm__subtitle">
                                    Тип компании
                                </p>
                            }
                            name="type"
                            rules={[
                                {
                                    required: true,
                                    message: "Заполните обязательное поле",
                                },
                            ]}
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
                            name="contract"
                            options={CONTRACT_VALUES}
                            onChange={(value: number) => {
                                props.checkContact(value)
                            }}
                            rules={[
                                {
                                    required: true,
                                    message: "Заполните обязательное поле",
                                },
                            ]}
                            validateStatus={
                                props.contactErrorInfo.visible ? "error" : ""
                            }
                            help={props.contactErrorInfo.message}
                            params={undefined}
                            debounceTime={undefined}
                            request={undefined}
                            valueEnum={undefined}
                        />
                        <ProFormDigit
                            label={<p className="SignUpForm__subtitle">ИНН</p>}
                            name="inn"
                            // width="md"
                            //   validateTrigger="onBlur"

                            rules={[
                                {
                                    required: true,
                                    message: "Заполните обязательное поле",
                                },
                                {
                                    validator: (
                                        // eslint-disable-next-line @typescript-eslint/no-explicit-any
                                        _: any,
                                        value: number | string
                                    ) => {
                                        // const [name, name1, name2] = value || [];
                                        if (!value) return Promise.resolve()
                                        // eslint-disable-next-line no-param-reassign
                                        value = value.toString()
                                        if (/[^0-9]/.test(value)) {
                                            return Promise.reject(
                                                new Error(
                                                    "ИНН может состоять только из цифр"
                                                )
                                            )
                                        }
                                        if (
                                            value.length < 10 ||
                                            value.length > 12 ||
                                            value.length === 11
                                        ) {
                                            return Promise.reject(
                                                new Error(
                                                    "ИНН должен содержать либо 10 цифр (юр. лицо), либо 12 цифр (физ. лицо)"
                                                )
                                            )
                                        }
                                        // заммитил, не корректно отрабатывала при вводи инн физ лица
                                        // const checkDigit = (
                                        //     // eslint-disable-next-line @typescript-eslint/no-explicit-any
                                        //     inn: any,
                                        //     coefficients: number[]
                                        // ) => {
                                        //     let n = 0
                                        //     // eslint-disable-next-line no-restricted-syntax, vars-on-top, guard-for-in, no-var
                                        //     for (var i in coefficients) {
                                        //         n += coefficients[i] * inn[i]
                                        //     }
                                        //     return (n % 11) % 10
                                        // }
                                        // const n10 = checkDigit(
                                        //     value,
                                        //     [2, 4, 10, 3, 5, 9, 4, 6, 8]
                                        // )
                                        // // eslint-disable-next-line radix
                                        // if (n10 !== parseInt(value[9])) {
                                        //     return Promise.reject(
                                        //         new Error(
                                        //             "Неправильное контрольное число"
                                        //         )
                                        //     )
                                        // }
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
                            name="name"
                            rules={[
                                {
                                    required: true,
                                    message: "Заполните обязательное поле",
                                },
                            ]}
                        />
                        <ProFormText
                            label={
                                <p className="SignUpForm__subtitle">
                                    Адрес компании
                                </p>
                            }
                            name="address"
                            rules={[
                                {
                                    required: true,
                                    message: "Заполните обязательное поле",
                                },
                            ]}
                        />
                    </StepsForm.StepForm>

                    <StepsForm.StepForm
                        name="step2"
                        title="Данные о пользователе"
                        className="SignUpForm__stepForm"
                    >
                        <ProFormText
                            label={
                                <p className="SignUpForm__subtitle">
                                    Должность
                                </p>
                            }
                            name="job"
                            rules={[
                                {
                                    required: true,
                                    message: "Заполните обязательное поле",
                                },
                            ]}
                        />
                        <ProForm.Group key="user">
                            <ProFormText
                                label={
                                    <p className="SignUpForm__subtitle">
                                        Фамилия
                                    </p>
                                }
                                name="lastname"
                                rules={[
                                    {
                                        required: true,
                                        message: "Заполните обязательное поле",
                                    },
                                ]}
                            />
                            <ProFormText
                                label={
                                    <p className="SignUpForm__subtitle">Имя</p>
                                }
                                name="firstname"
                                rules={[
                                    {
                                        required: true,
                                        message: "Заполните обязательное поле",
                                    },
                                ]}
                            />
                            <ProFormText
                                label={
                                    <p className="SignUpForm__subtitle">
                                        Отчество
                                    </p>
                                }
                                name="surname"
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
                            name="phone"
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
                                        if (!value) return Promise.resolve()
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
                                // eslint-disable-next-line @typescript-eslint/no-explicit-any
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
                                // eslint-disable-next-line @typescript-eslint/no-explicit-any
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
                            name="email"
                            fieldProps={{
                                defaultValue: "",
                                autoComplete: "off/username",
                            }}
                            rules={[
                                {
                                    required: true,
                                    message: "Заполните обязательное поле",
                                },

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
                            />
                        </Form.Item>
                        <ProForm.Group key="password">
                            <ProFormText.Password
                                name="password"
                                label={
                                    <p className="SignUpForm__subtitle">
                                        Пароль
                                    </p>
                                }
                                width="md"
                                fieldProps={{
                                    autoComplete: "off/new-password",
                                }}
                                hasFeedback
                                rules={[
                                    {
                                        required: true,
                                        message: "Заполните обязательное поле",
                                    },
                                    {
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
                                {({ password }) => {
                                    return (
                                        <ProFormText.Password
                                            name="confirmPassword"
                                            fieldProps={{
                                                autoComplete:
                                                    "off/new-password",
                                            }}
                                            width="md"
                                            hasFeedback
                                            label={
                                                <p className="SignUpForm__subtitle">
                                                    Подтверждение пароля
                                                </p>
                                            }
                                            rules={[
                                                {
                                                    required: true,
                                                    message:
                                                        "Подтвердите пароль",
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
                                    )
                                }}
                            </ProFormDependency>
                        </ProForm.Group>
                    </StepsForm.StepForm>
                    <StepsForm.StepForm
                        name="step3"
                        title="Дополнительно"
                        className="SignUpForm__stepForm"
                    >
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
                                        .sort((a, b) => {
                                            return a.groupName.localeCompare(
                                                b.groupName
                                            )
                                        })
                                        .map((value) => {
                                            return (
                                                <Col
                                                    key={value.groupId}
                                                    span={12}
                                                >
                                                    <Checkbox
                                                        value={value.groupId}
                                                    >
                                                        {value.groupName}
                                                    </Checkbox>
                                                </Col>
                                            )
                                        })}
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
                                    {filteredServices?.map((o) => {
                                        return (
                                            <Col key={o.value} span={12}>
                                                <Checkbox value={o.value}>
                                                    {o.label}
                                                </Checkbox>
                                            </Col>
                                        )
                                    })}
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
                            {`При размещении (вводе) своих персональных данных на
                            Интернет-сайте lkp-new.samberi.com и нажатии на
                            кнопку "Регистрация" я даю своё СОГЛАСИЕ на
                            обработку своих персональных данных, указанных в
                            настоящей Анкете, и подтверждаю, что даю такое
                            согласие, действуя в своей воле и своем интересе`}
                        </ProFormCheckbox>
                        <div className="captcha">
                            <Reaptcha
                                ref={props.captchaRef}
                                sitekey={environment.default.SITE_KEY}
                                onVerify={() => {
                                    return props.setReCapthca(true)
                                }}
                                onRender={() => {
                                    return props.setLoading(false)
                                }}
                                // size="invisible"
                            />
                        </div>
                    </StepsForm.StepForm>
                </StepsForm>
            </Spin>
        </div>
    )
}
