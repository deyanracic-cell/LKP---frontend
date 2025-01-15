import {
    Modal,
    Select,
    Form,
    DatePicker,
    Spin,
    Input,
    Row,
    Col,
} from 'antd'
import { IOutsourcingEmployeeAddComponentProps } from 'types'
import locale from 'antd/es/date-picker/locale/ru_RU'
import { PhoneOutlined } from '@ant-design/icons'
import dayjs, { Dayjs } from 'dayjs'
import { UploadPhoto } from './photo'
import { MaskedInput } from 'antd-mask-input'
import { TitleModal } from 'components/ui/titleModal/titleModal'
import { ReactComponent as ModalCloseIcon } from '../../../../../icons/cancel-icon.svg'
import './styles.css';
import { BaseButton } from 'components/ui/BaseButton/BaseButton'
import { ButtonDashed } from 'components/ui/buttonDashed/buttonDashed'

const { Option } = Select
const minAgeDate = dayjs().add(-14, 'year')

export const OutsourcingEmployeeAddComponent: React.FC<
    IOutsourcingEmployeeAddComponentProps
> = (props) => {
    return (
        <Modal
            className="modal add-employee OutsourcingEmployeeAddComponent"
            width="700px"
            styles={{ body: { overflowY: 'auto' } }}
            // bodyStyle={{ overflowY: "auto" }}
            centered
            keyboard={false}
            maskClosable={false}
            getContainer={false}
            forceRender
            title={<TitleModal text={props.title} />}
            open={props.visible}
            onCancel={props.close}
            footer={null}
            closeIcon={<ModalCloseIcon />}
        >
            <Form
                labelCol={{ span: 7 }}
                form={props.form}
                layout="horizontal"
                size="small"
                onFinish={async (values) => {
                    return await props.applyParameters()
                }}
            >
                <Spin spinning={props.loading} delay={300}>
                    <Form.Item className="OutsourcingEmployeeAddComponent__item">
                        <UploadPhoto
                            form={props.form}
                            isEdit={props.title === 'Редактирование сотрудника'}
                            visible={props.visible}
                        />
                    </Form.Item>
                    <Form.Item
                        className="OutsourcingEmployeeAddComponent__item"
                        name="surname"
                        label={
                            <p className="OutsourcingEmployeeAddComponent__subtitle">
                                Фамилия
                            </p>
                        }
                        rules={[{ required: true, message: '' }]}
                    >
                        <Input disabled={props.isRevision} />
                    </Form.Item>
                    <Form.Item
                        className="OutsourcingEmployeeAddComponent__item"
                        name="oldSurname"
                        label={
                            <p className="OutsourcingEmployeeAddComponent__subtitle">
                                Старая фамилия
                            </p>
                        }
                    >
                        <Input
                            placeholder={'Если фамилия менялась'}
                            disabled={props.isRevision}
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
                        rules={[{ required: true, message: '' }]}
                    >
                        <Input disabled={props.isRevision} />
                    </Form.Item>

                    <Form.Item
                        className="OutsourcingEmployeeAddComponent__item"
                        name="patronymic"
                        label={
                            <p className="OutsourcingEmployeeAddComponent__subtitle">
                                Отчество
                            </p>
                        }
                        rules={[{ required: true, message: '' }]}
                    >
                        <Input disabled={props.isRevision} />
                    </Form.Item>

                    <Form.Item
                        className="OutsourcingEmployeeAddComponent__item"
                        name="birthdate"
                        label={
                            <p className="OutsourcingEmployeeAddComponent__subtitle">
                                Дата рождения
                            </p>
                        }
                        rules={[{ required: true, message: '' }]}
                    >
                        <DatePicker
                            disabled={props.isRevision}
                            format="DD.MM.YYYY"
                            size="small"
                            style={{ width: '100%' }}
                            locale={locale}
                            disabledDate={(currentDate: Dayjs) => {
                                return minAgeDate.isBefore(currentDate, 'day')
                            }}
                        />
                    </Form.Item>

                    <Row style={{ width: '100%' }} justify={'end'}>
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
                                            'Пожалуйста, введите серию паспорта',
                                    },
                                    // { pattern: new RegExp("^\\d{4}$"), message: "Серия должна состоять из 4 цифр" }
                                ]}
                            >
                                <Input
                                    disabled={props.isRevision}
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
                                        message:
                                            'Пожалуйста, введите номер паспорта',
                                    },
                                    // { pattern: new RegExp("^\\d{6}$"),
                                    // message: "Номер должен состоять из 6 цифр" }
                                ]}
                            >
                                <Input
                                    placeholder="номер"
                                    disabled={props.isRevision}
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
                        rules={[{ required: true, message: '' }]}
                    >
                        <DatePicker
                            disabled={props.isRevision}
                            format="DD.MM.YYYY"
                            size="small"
                            style={{ width: '100%' }}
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
                        rules={[{ required: true, message: '' }]}
                    >
                        <Input disabled={props.isRevision} />
                    </Form.Item>

                    {props.title === 'Редактирование сотрудника' ? (
                        <Form.Item
                            className="OutsourcingEmployeeAddComponent__item"
                            name="phone"
                            label={
                                <p className="OutsourcingEmployeeAddComponent__subtitle">
                                    Номер телефона
                                </p>
                            }
                            rules={[
                                {
                                    required: true,
                                    message: 'Пожалуйста, введите телефон!',
                                },
                                {
                                    pattern: new RegExp(
                                        '^\\d{1}\\d{3}\\d{3}\\d{2}\\d{2}$'
                                    ),
                                    message: 'Некорректный формат телефона',
                                },
                            ]}
                        >
                            <Input
                                maxLength={11}
                                addonBefore={<PhoneOutlined rev={undefined} />}
                            />
                        </Form.Item>
                    ) : (
                        <Form.Item
                            className="OutsourcingEmployeeAddComponent__item"
                            name="phone"
                            label={
                                <p className="OutsourcingEmployeeAddComponent__subtitle">
                                    Номер телефона
                                </p>
                            }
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
                        </Form.Item>
                    )}
                    <Form.Item
                        name="address"
                        label={
                            <p className="OutsourcingEmployeeAddComponent__subtitle">
                                Адрес регистрации
                            </p>
                        }
                        rules={[{ required: true, message: '' }]}
                    >
                        <Input
                            disabled={props.isRevision}
                            placeholder={
                                'Индекс, город, улица, дом, корпус или строение, номер квартиры'
                            }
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
                        rules={[{ required: true, message: '' }]}
                    >
                        <Select
                            placeholder="Укажите город"
                            optionFilterProp="children"
                            allowClear={true}
                            filterOption={(
                                input: string,
                                option: { children: string } | undefined
                            ) =>
                                option
                                    ? option.children
                                          .toLowerCase()
                                          .indexOf(input.toLowerCase()) >= 0
                                    : false
                            }
                        >
                            {props.listCities.map((param) => (
                                <Option key={param.id} value={param.id}>
                                    {param.id
                                        ? param.value
                                        : 'Город неопределен'}
                                </Option>
                            ))}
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
                            style={{ width: '100%' }}
                            locale={locale}
                            disabledDate={(currentDate: Dayjs) => {
                                return dayjs().isAfter(currentDate, 'day')
                            }}
                        />
                    </Form.Item>
                    <div className="OutsourcingEmployeeAddComponent__footer">
                        <ButtonDashed text="Отмена" onClick={props.close} />
                        <BaseButton
                            text="Сохранить"
                            type="submit"
                            disabled={props.loading}
                        />
                    </div>
                </Spin>
            </Form>
        </Modal>
    )
}
