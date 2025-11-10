import { FC, memo } from 'react';

import { PhoneOutlined } from '@ant-design/icons';
import { Col, DatePicker, Form, FormInstance, Input, Row, Select } from 'antd';
import locale from 'antd/es/date-picker/locale/ru_RU';
import { MaskedInput } from 'antd-mask-input';
import { DOCUMENT_TYPE_LIST, REQUIRED_FIELD_MESSAGE } from 'const/constants';
import dayjs, { Dayjs } from 'dayjs';
import { IFormItemRevision, IValue } from 'types';
import {
    validateAddress,
    validateInnIndividual,
    validateMaskPhoneNumber,
    validateOnlyRussianLetter,
    validationRules,
} from 'utils/validationRules';

import './styles.css';

const { Option } = Select;
const minAgeDate = dayjs().add(-14, 'year');
// если текущий день и месяц не существуют в предыдущем году, отрегулируем на последний день предыдущего месяца
const adjustedMinAgeDate = minAgeDate.date(
    minAgeDate.date() > dayjs(minAgeDate).daysInMonth()
        ? dayjs(minAgeDate).daysInMonth()
        : minAgeDate.date(),
);

interface IOutsourcingEmployeeAddOtherItemsProps {
    formItemRevision?: IFormItemRevision;
    form: FormInstance;
    listCities: IValue[];
}

export const OutsourcingEmployeeAddOtherItems: FC<IOutsourcingEmployeeAddOtherItemsProps> = memo(
    ({ form, formItemRevision, listCities }) => {
        return (
            <>
                <Form.Item
                    className="OutsourcingEmployeeAddComponent__item"
                    name="surname"
                    label={<p className="OutsourcingEmployeeAddComponent__subtitle">Фамилия</p>}
                    rules={[
                        validationRules.employeeCard,
                        {
                            validator: validateOnlyRussianLetter,
                        },
                    ]}
                >
                    <Input disabled={formItemRevision?.surname} maxLength={99} />
                </Form.Item>
                <Form.Item
                    className="OutsourcingEmployeeAddComponent__item"
                    name="oldSurname"
                    label={
                        <p className="OutsourcingEmployeeAddComponent__subtitle">Старая фамилия</p>
                    }
                    rules={[
                        {
                            validator: validateOnlyRussianLetter,
                        },
                    ]}
                >
                    <Input
                        placeholder="Если фамилия менялась"
                        disabled={formItemRevision?.oldSurname}
                        maxLength={99}
                    />
                </Form.Item>

                <Form.Item
                    className="OutsourcingEmployeeAddComponent__item"
                    name="firstname"
                    label={<p className="OutsourcingEmployeeAddComponent__subtitle">Имя</p>}
                    rules={[
                        validationRules.employeeCard,
                        {
                            validator: validateOnlyRussianLetter,
                        },
                    ]}
                >
                    <Input disabled={formItemRevision?.firstname} maxLength={99} />
                </Form.Item>

                <Form.Item
                    className="OutsourcingEmployeeAddComponent__item"
                    name="patronymic"
                    label={<p className="OutsourcingEmployeeAddComponent__subtitle">Отчество</p>}
                    rules={[
                        validationRules.employeeCard,
                        {
                            validator: validateOnlyRussianLetter,
                        },
                    ]}
                    tooltip='В случае отсутствия отчества необходимо написать "нет отчества" - для тех пользователей, у которых нет отчества'
                >
                    <Input disabled={formItemRevision?.patronymic} maxLength={99} />
                </Form.Item>

                <Form.Item
                    className="OutsourcingEmployeeAddComponent__item"
                    name="birthdate"
                    label={
                        <p className="OutsourcingEmployeeAddComponent__subtitle">Дата рождения</p>
                    }
                    rules={[validationRules.employeeCard]}
                >
                    <DatePicker
                        disabled={formItemRevision?.birthdate}
                        format="DD.MM.YYYY"
                        size="small"
                        style={{ width: '100%' }}
                        locale={locale}
                        defaultPickerValue={adjustedMinAgeDate}
                        disabledDate={(currentDate: Dayjs) => {
                            return minAgeDate.isBefore(currentDate, 'day');
                        }}
                    />
                </Form.Item>

                <Form.Item
                    className="OutsourcingEmployeeAddComponent__item"
                    name="documentType"
                    label={
                        <p className="OutsourcingEmployeeAddComponent__subtitle">Вид документа</p>
                    }
                    rules={[
                        {
                            required: !formItemRevision?.documentType,
                            message: REQUIRED_FIELD_MESSAGE,
                        },
                    ]}
                >
                    <Select
                        placeholder="Укажите вид документа"
                        disabled={formItemRevision?.documentType}
                        allowClear
                        className="OutsourcingEmployeeAddComponent__select"
                    >
                        {DOCUMENT_TYPE_LIST.map((item) => {
                            return (
                                <Option key={item} value={item}>
                                    {item}
                                </Option>
                            );
                        })}
                    </Select>
                </Form.Item>

                <Row style={{ width: '100%' }} justify="end">
                    <Col span={11}>
                        <Form.Item
                            className="OutsourcingEmployeeAddComponent__item"
                            hasFeedback
                            name="passportSeries"
                            label={
                                <p className="OutsourcingEmployeeAddComponent__subtitle">Паспорт</p>
                            }
                            validateDebounce={1000}
                            rules={[
                                {
                                    required: true,
                                    message: 'Пожалуйста, введите серию паспорта',
                                },
                            ]}
                        >
                            <Input
                                disabled={formItemRevision?.passportSeries}
                                placeholder="серия"
                                style={{ marginLeft: '10px' }}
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
                                    message: 'Пожалуйста, введите номер паспорта',
                                },
                            ]}
                        >
                            <Input
                                placeholder="номер"
                                disabled={formItemRevision?.passportNumber}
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
                        disabled={formItemRevision?.passportIssueDate}
                        format="DD.MM.YYYY"
                        size="small"
                        style={{ width: '100%' }}
                        locale={locale}
                        disabledDate={(currentDate: Dayjs) => {
                            return dayjs().isBefore(currentDate, 'day');
                        }}
                    />
                </Form.Item>

                <Form.Item
                    className="OutsourcingEmployeeAddComponent__item"
                    name="inn"
                    label={<p className="OutsourcingEmployeeAddComponent__subtitle">ИНН</p>}
                    rules={[
                        validationRules.employeeCard,
                        {
                            validator(_, value) {
                                return validateInnIndividual(value);
                            },
                        },
                    ]}
                >
                    <Input disabled={formItemRevision?.inn} maxLength={12} />
                </Form.Item>
                <Form.Item
                    className="OutsourcingEmployeeAddComponent__item"
                    name="phone"
                    label={
                        <p className="OutsourcingEmployeeAddComponent__subtitle">Номер телефона</p>
                    }
                    rules={[
                        validationRules.employeeCard,
                        {
                            validator: validateMaskPhoneNumber,
                        },
                    ]}
                >
                    <MaskedInput
                        key={new Date().getTime()}
                        mask="+7 000 000 00 00"
                        value={form.getFieldValue('phone')}
                        onChange={(e) => {
                            form.setFieldsValue({
                                phone: e.target.value,
                            });
                        }}
                        addonBefore={<PhoneOutlined rev={undefined} />}
                        disabled={formItemRevision?.phone}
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
                        disabled={formItemRevision?.address}
                        placeholder="Индекс, город, улица, дом, корпус или строение, номер квартиры"
                        maxLength={99}
                    />
                </Form.Item>

                <Form.Item
                    className="OutsourcingEmployeeAddComponent__item"
                    name="city"
                    label={
                        <p className="OutsourcingEmployeeAddComponent__subtitle">Город работы</p>
                    }
                    rules={[validationRules.employeeCard]}
                >
                    <Select
                        placeholder="Укажите город"
                        optionFilterProp="children"
                        disabled={formItemRevision?.city}
                        allowClear
                        filterOption={(input: string, option: { children: string } | undefined) => {
                            return option
                                ? option.children.toLowerCase().indexOf(input.toLowerCase()) >= 0
                                : false;
                        }}
                        className="OutsourcingEmployeeAddComponent__select"
                    >
                        {listCities.map((param) => {
                            return (
                                <Option key={param.id} value={param.id}>
                                    {param.id ? param.value : 'Город не определен'}
                                </Option>
                            );
                        })}
                    </Select>
                </Form.Item>
                <Form.Item
                    className="OutsourcingEmployeeAddComponent__item"
                    name="date"
                    label={<p className="OutsourcingEmployeeAddComponent__subtitle">Применить с</p>}
                >
                    <DatePicker
                        format="DD.MM.YYYY"
                        size="small"
                        style={{ width: '100%' }}
                        locale={locale}
                        disabledDate={(currentDate: Dayjs) => {
                            return dayjs().isAfter(currentDate, 'day');
                        }}
                        disabled={formItemRevision?.date}
                    />
                </Form.Item>
            </>
        );
    },
);
