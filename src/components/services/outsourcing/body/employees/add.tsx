import {
    Modal,
    Button,
    Select,
    Form,
    DatePicker,
    Spin,
    Space,
    Input,
    Row,
    Col,
    Upload,
} from 'antd'
import { IOutsourcingEmployeeAddComponentProps } from 'types'
import locale from 'antd/es/date-picker/locale/ru_RU'
import { ReactComponent as ButtonOkWhiteIcon } from 'icons/button_ok_white.svg'
import { ReactComponent as ButtonCancelWhiteIcon } from 'icons/button_cancel_white.svg'
import { PhoneOutlined } from '@ant-design/icons'
import dayjs, { Dayjs } from 'dayjs'
import { UploadPhoto } from './photo'
import { MaskedInput } from 'antd-mask-input'
import { CheckOutlined } from '@ant-design/icons';


const { Option } = Select
const minAgeDate = dayjs().add(-14, 'year')

export const OutsourcingEmployeeAddComponent: React.FC<
    IOutsourcingEmployeeAddComponentProps
> = (props) => {
    return (
        <Modal
            className="modal add-employee"
            width="700px"
            styles={{ body: { overflowY: 'auto' } }}
            // bodyStyle={{ overflowY: "auto" }}
            centered
            keyboard={false}
            maskClosable={false}
            getContainer={false}
            forceRender
            title={props.title}
            open={props.visible}
            onCancel={props.close}
            footer={null}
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
                    <Form.Item>
                        {/* заглушка - временное решение, пока не пришлюс фото с бека */}
                        {props.title === 'Редактирование сотрудника' ? (
                            <Row justify={"center"}>
                                <Upload
                                    style={{ justifyContent: 'center' }}
                                    listType="picture-card"
                                    maxCount={1}
                                    multiple={false}
                                    disabled={true}
                                    accept=".png,.jpg,.jpeg"
                                >
                                    <CheckOutlined />
                                </Upload>
                            </Row>
                        ) : (
                            <UploadPhoto />
                        )}
                    </Form.Item>

                    <Form.Item
                        name="surname"
                        label="Фамилия"
                        rules={[{ required: true, message: '' }]}
                    >
                        <Input />
                    </Form.Item>
                    <Form.Item name="oldSurname" label="Старая фамилия">
                        <Input placeholder={'Если фамилия менялась'} />
                    </Form.Item>

                    <Form.Item
                        name="firstname"
                        label="Имя"
                        rules={[{ required: true, message: '' }]}
                    >
                        <Input />
                    </Form.Item>

                    <Form.Item
                        name="patronymic"
                        label="Отчество"
                        rules={[{ required: true, message: '' }]}
                    >
                        <Input />
                    </Form.Item>

                    <Form.Item
                        name="birthdate"
                        label="Дата рождения"
                        rules={[{ required: true, message: '' }]}
                    >
                        <DatePicker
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
                        <Col span={9}>
                            <Form.Item
                                hasFeedback
                                name="passportSeries"
                                label="Паспорт"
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
                                    placeholder="серия"
                                    style={{ marginLeft: '10px' }}
                                />
                            </Form.Item>
                        </Col>

                        <Col span={13}>
                            <Form.Item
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
                                <Input placeholder="номер" />
                            </Form.Item>
                        </Col>
                    </Row>
                    <Form.Item
                        name="passportIssueDate"
                        label="Дата выдачи паспорта"
                        rules={[{ required: true, message: '' }]}
                    >
                        <DatePicker
                            format="DD.MM.YYYY"
                            size="small"
                            style={{ width: '100%' }}
                            locale={locale}
                        />
                    </Form.Item>

                    <Form.Item
                        name="inn"
                        label="ИНН"
                        rules={[{ required: true, message: '' }]}
                    >
                        <Input />
                    </Form.Item>

                    {props.title === 'Редактирование сотрудника' ? (
                        <Form.Item
                            name="phone"
                            label="Номер телефона"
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
                            name="phone"
                            label="Номер телефона"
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
                        label="Адрес регистрации"
                        rules={[{ required: true, message: '' }]}
                    >
                        <Input
                            placeholder={
                                'Индекс, город, улица, дом, корпус или строение, номер квартиры'
                            }
                        />
                    </Form.Item>

                    <Form.Item
                        name="city"
                        label="Город работы"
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
                    <Form.Item name="date" label="Применить с">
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

                    <Row justify={'end'}>
                        <Button
                            className="red"
                            key={'close'}
                            size="middle"
                            onClick={props.close}
                        >
                            <Space>
                                <ButtonCancelWhiteIcon />
                                Отмена
                            </Space>
                        </Button>

                        <Button
                            className="primary"
                            disabled={props.loading}
                            key={'save'}
                            size="middle"
                            htmlType="submit"
                            style={{ marginLeft: '3px' }}
                        >
                            <Space>
                                <ButtonOkWhiteIcon />
                                Сохранить
                            </Space>
                        </Button>
                    </Row>
                </Spin>
            </Form>
        </Modal>
    )
}
