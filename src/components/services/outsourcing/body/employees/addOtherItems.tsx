import { Select, Form, DatePicker, Input, Row, Col } from "antd"
import { IOutsourcingEmployeeAddOtherItemsProps } from "types"
import locale from "antd/es/date-picker/locale/ru_RU"
import dayjs, { Dayjs } from "dayjs"
import { MaskedInput } from "antd-mask-input"
import "./styles.css"
// eslint-disable-next-line import/no-extraneous-dependencies
import { PhoneOutlined } from "@ant-design/icons"
import {
    validateAddress,
    validateInnIndividual,
    validateMaskPhoneNumber,
    validateNumberPassport,
    validateOnlyRussianLetter,
    validateSeriesPassport,
    validationRules,
} from "utils/validationRules"
import React, { memo } from "react"

const { Option } = Select
const minAgeDate = dayjs().add(-14, "year")
// если текущий день и месяц не существуют в предыдущем году, отрегулируем на последний день предыдущего месяца
const adjustedMinAgeDate = minAgeDate.date(
    minAgeDate.date() > dayjs(minAgeDate).daysInMonth()
        ? dayjs(minAgeDate).daysInMonth()
        : minAgeDate.date()
)

export const OutsourcingEmployeeAddOtherItems: React.FC<IOutsourcingEmployeeAddOtherItemsProps> =
    memo((props) => {
        return (
            <>
                <Form.Item
                    className="OutsourcingEmployeeAddComponent__item"
                    name="surname"
                    label={
                        <p className="OutsourcingEmployeeAddComponent__subtitle">
                            Фамилия
                        </p>
                    }
                    rules={[
                        validationRules.employeeCard,
                        {
                            validator: validateOnlyRussianLetter,
                        },
                    ]}
                >
                    <Input disabled={props.isRevision} maxLength={99} />
                </Form.Item>
                <Form.Item
                    className="OutsourcingEmployeeAddComponent__item"
                    name="oldSurname"
                    label={
                        <p className="OutsourcingEmployeeAddComponent__subtitle">
                            Старая фамилия
                        </p>
                    }
                    rules={[
                        {
                            validator: validateOnlyRussianLetter,
                        },
                    ]}
                >
                    <Input
                        placeholder="Если фамилия менялась"
                        disabled={props.isRevision}
                        maxLength={99}
                    />
                </Form.Item>

                <Form.Item
                    className="OutsourcingEmployeeAddComponent__item"
                    name="firstname"
                    label={
                        <p className="OutsourcingEmployeeAddComponent__subtitle">
                            Имя
                        </p>
                    }
                    rules={[
                        validationRules.employeeCard,
                        {
                            validator: validateOnlyRussianLetter,
                        },
                    ]}
                >
                    <Input disabled={props.isRevision} maxLength={99} />
                </Form.Item>

                <Form.Item
                    className="OutsourcingEmployeeAddComponent__item"
                    name="patronymic"
                    label={
                        <p className="OutsourcingEmployeeAddComponent__subtitle">
                            Отчество
                        </p>
                    }
                    rules={[
                        validationRules.employeeCard,
                        {
                            validator: validateOnlyRussianLetter,
                        },
                    ]}
                    tooltip='В случае отсутствия отчества необходимо написать "нет отчества" - для тех пользователей, у которых нет отчества'
                >
                    <Input disabled={props.isRevision} maxLength={99} />
                </Form.Item>

                <Form.Item
                    className="OutsourcingEmployeeAddComponent__item"
                    name="birthdate"
                    label={
                        <p className="OutsourcingEmployeeAddComponent__subtitle">
                            Дата рождения
                        </p>
                    }
                    rules={[validationRules.employeeCard]}
                >
                    <DatePicker
                        disabled={props.isRevision}
                        format="DD.MM.YYYY"
                        size="small"
                        style={{ width: "100%" }}
                        locale={locale}
                        defaultPickerValue={adjustedMinAgeDate}
                        disabledDate={(currentDate: Dayjs) => {
                            return minAgeDate.isBefore(currentDate, "day")
                        }}
                    />
                </Form.Item>

                <Row style={{ width: "100%" }} justify="end">
                    <Col span={11}>
                        <Form.Item
                            className="OutsourcingEmployeeAddComponent__item"
                            hasFeedback
                            name="passportSeries"
                            label={
                                <p className="OutsourcingEmployeeAddComponent__subtitle">
                                    Паспорт
                                </p>
                            }
                            validateDebounce={1000}
                            rules={[
                                {
                                    required: true,
                                    message:
                                        "Пожалуйста, введите серию паспорта",
                                },
                                { validator: validateSeriesPassport },
                            ]}
                        >
                            <Input
                                disabled={props.isRevision}
                                placeholder="серия"
                                style={{ marginLeft: "10px" }}
                                maxLength={4}
                            />
                        </Form.Item>
                    </Col>

                    <Col span={13}>
                        <Form.Item
                            className="OutsourcingEmployeeAddComponent__item"
                            hasFeedback
                            name="passportNumber"
                            validateDebounce={1000}
                            rules={[
                                {
                                    required: true,
                                    message:
                                        "Пожалуйста, введите номер паспорта",
                                },
                                // { pattern: new RegExp("^\\d{6}$"),
                                // message: "Номер должен состоять из 6 цифр" }
                                { validator: validateNumberPassport },
                            ]}
                        >
                            <Input
                                placeholder="номер"
                                disabled={props.isRevision}
                                maxLength={6}
                            />
                        </Form.Item>
                    </Col>
                </Row>
                <Form.Item
                    className="OutsourcingEmployeeAddComponent__item"
                    name="passportIssueDate"
                    label={
                        <p className="OutsourcingEmployeeAddComponent__subtitle">
                            Дата выдачи паспорта
                        </p>
                    }
                    rules={[validationRules.employeeCard]}
                >
                    <DatePicker
                        disabled={props.isRevision}
                        format="DD.MM.YYYY"
                        size="small"
                        style={{ width: "100%" }}
                        locale={locale}
                    />
                </Form.Item>

                <Form.Item
                    className="OutsourcingEmployeeAddComponent__item"
                    name="inn"
                    label={
                        <p className="OutsourcingEmployeeAddComponent__subtitle">
                            ИНН
                        </p>
                    }
                    rules={[
                        validationRules.employeeCard,
                        {
                            validator(_, value) {
                                return validateInnIndividual(value)
                            },
                        },
                    ]}
                >
                    <Input disabled={props.isRevision} maxLength={12} />
                </Form.Item>
                <Form.Item
                    className="OutsourcingEmployeeAddComponent__item"
                    name="phone"
                    label={
                        <p className="OutsourcingEmployeeAddComponent__subtitle">
                            Номер телефона
                        </p>
                    }
                    rules={[
                        validationRules.employeeCard,
                        {
                            validator: validateMaskPhoneNumber,
                        },
                    ]}
                >
                    <MaskedInput
                        mask="+7 000 000 00 00"
                        value={props.form.getFieldValue("phone")}
                        onChange={(e) => {
                            props.form.setFieldsValue({
                                phone: e.target.value,
                            })
                        }}
                        addonBefore={<PhoneOutlined rev={undefined} />}
                    />
                </Form.Item>
                <Form.Item
                    name="address"
                    label={
                        <p className="OutsourcingEmployeeAddComponent__subtitle">
                            Адрес регистрации
                        </p>
                    }
                    rules={[
                        validationRules.employeeCard,
                        {
                            validator: validateAddress,
                        },
                    ]}
                >
                    <Input
                        disabled={props.isRevision}
                        placeholder="Индекс, город, улица, дом, корпус или строение, номер квартиры"
                        maxLength={99}
                    />
                </Form.Item>

                <Form.Item
                    className="OutsourcingEmployeeAddComponent__item"
                    name="city"
                    label={
                        <p className="OutsourcingEmployeeAddComponent__subtitle">
                            Город работы
                        </p>
                    }
                    rules={[validationRules.employeeCard]}
                >
                    <Select
                        placeholder="Укажите город"
                        optionFilterProp="children"
                        allowClear
                        filterOption={(
                            input: string,
                            option: { children: string } | undefined
                        ) => {
                            return option
                                ? option.children
                                      .toLowerCase()
                                      .indexOf(input.toLowerCase()) >= 0
                                : false
                        }}
                    >
                        {props.listCities.map((param) => {
                            return (
                                <Option key={param.id} value={param.id}>
                                    {param.id
                                        ? param.value
                                        : "Город неопределен"}
                                </Option>
                            )
                        })}
                    </Select>
                </Form.Item>
                <Form.Item
                    className="OutsourcingEmployeeAddComponent__item"
                    name="date"
                    label={
                        <p className="OutsourcingEmployeeAddComponent__subtitle">
                            Применить с
                        </p>
                    }
                >
                    <DatePicker
                        format="DD.MM.YYYY"
                        size="small"
                        style={{ width: "100%" }}
                        locale={locale}
                        disabledDate={(currentDate: Dayjs) => {
                            return dayjs().isAfter(currentDate, "day")
                        }}
                    />
                </Form.Item>
            </>
        )
    })
