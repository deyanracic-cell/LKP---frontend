import 'antd/dist/antd.css'
import '../styles.css'
import {
    Button,
    DatePicker,
    Form,
    Input,
    Modal,
    Select,
    Space,
    Spin,
    TimePicker,
} from 'antd'
import { IModalChangeApplicationFormProps } from 'types'
import { ReactComponent as ButtonOkWhiteIcon } from 'icons/button_ok_white.svg'
import { ReactComponent as ButtonCancelWhiteIcon } from 'icons/button_cancel_white.svg'
import locale from 'antd/es/date-picker/locale/ru_RU'
import { arrWeeksDay } from 'modules/weeksday'
import { Fragment } from 'react'
import moment, { Moment } from 'moment'

const { Option } = Select
const { TextArea } = Input
const weeksday = arrWeeksDay()

export const ModalChangeApplicationForm: React.FC<
    IModalChangeApplicationFormProps
> = (props) => {
    const closeModal = () => {
        props.setVisible(false)
        props.setDefaultParameters()
    }

    return (
        <Modal
            className="modal chg-application"
            width="700px"
            bodyStyle={{ overflowY: 'auto' }}
            centered
            keyboard={false}
            maskClosable={false}
            getContainer={false}
            title={props.title}
            visible={props.visible}
            onCancel={closeModal}
            footer={
                <Space direction="horizontal" size={2}>
                    <Button className="red" key={'close'} onClick={closeModal}>
                        <ButtonCancelWhiteIcon />
                        <span style={{ marginLeft: '10px' }}>Отмена</span>
                    </Button>
                    <Button
                        className="primary"
                        disabled={!props.formChange}
                        key={'save'}
                        onClick={() => props.applyParameters(false)}
                    >
                        <ButtonOkWhiteIcon />
                        <span style={{ marginLeft: '10px' }}>Сохранить</span>
                    </Button>
                    <Button
                        className="green"
                        disabled={!props.formChange}
                        key={'send'}
                        onClick={() => props.applyParameters(true)}
                    >
                        <ButtonOkWhiteIcon />
                        <span style={{ marginLeft: '10px' }}>
                            Сохранить и отправить
                        </span>
                    </Button>
                </Space>
            }
        >
            <Form
                labelCol={{ span: 7 }}
                form={props.form}
                layout="horizontal"
                size="small"
                // initialValues={{
                //     formats: props.stateCommon.availableFormats.map((param) => (param.id)),
                //     cities: props.stateCommon.availableCities.map((param) => (param.id)),
                //     stores: props.stateCommon.availableStores.map((param) => (param.id))
                // }}
            >
                <Spin spinning={props.upsertLoad} delay={300}>
                    {props.commanModalMode ? (
                        ''
                    ) : (
                        <Fragment>
                            <Form.Item
                                name="formats"
                                label="Форматы"
                                rules={[{ required: true, message: '' }]}
                            >
                                <Select
                                    mode="multiple"
                                    maxTagCount="responsive"
                                    placeholder="Укажите форматы"
                                    optionFilterProp="children"
                                    allowClear={true}
                                    filterOption={(
                                        input: string,
                                        option: { children: string } | undefined
                                    ) =>
                                        option
                                            ? option.children
                                                  .toLowerCase()
                                                  .indexOf(
                                                      input.toLowerCase()
                                                  ) >= 0
                                            : false
                                    }
                                    onChange={(value: string | string[]) => {
                                        //@ts-ignore
                                        if (value.includes('all')) {
                                            let fr =
                                                props.stateCommon.availableFormats.map(
                                                    (param) => param.id
                                                )
                                            props.setFormatsParamsValue(fr)
                                            props.form.setFieldsValue({
                                                formats: fr,
                                            })
                                        } else {
                                            props.setFormatsParamsValue(value)
                                        }
                                    }}
                                >
                                    <Option value="all">Выбрать всё</Option>
                                    {props.stateCommon.availableFormats.map(
                                        (param) => (
                                            <Option
                                                key={param.id}
                                                value={param.id}
                                            >
                                                {param.id
                                                    ? param.value
                                                    : 'Формат не настроен'}
                                            </Option>
                                        )
                                    )}
                                </Select>
                            </Form.Item>
                            <Form.Item
                                name="cities"
                                label="Города"
                                rules={[{ required: true, message: '' }]}
                            >
                                <Select
                                    mode="multiple"
                                    maxTagCount="responsive"
                                    placeholder="Укажите города"
                                    optionFilterProp="children"
                                    allowClear={true}
                                    filterOption={(
                                        input: string,
                                        option: { children: string } | undefined
                                    ) =>
                                        option
                                            ? option.children
                                                  .toLowerCase()
                                                  .indexOf(
                                                      input.toLowerCase()
                                                  ) >= 0
                                            : false
                                    }
                                    onChange={(value: string | string[]) => {
                                        //@ts-ignore
                                        if (value.includes('all')) {
                                            let fr =
                                                props.stateCommon.availableCities.map(
                                                    (param) => param.id
                                                )
                                            props.setCitiesParamsValue(fr)
                                            props.form.setFieldsValue({
                                                cities: fr,
                                            })
                                        } else {
                                            props.setCitiesParamsValue(value)
                                        }
                                    }}
                                >
                                    <Option value="all">Выбрать всё</Option>
                                    {props.stateCommon.availableCities.map(
                                        (param) => (
                                            <Option
                                                key={param.id}
                                                value={param.id}
                                            >
                                                {param.id
                                                    ? param.value
                                                    : 'Город неопределен'}
                                            </Option>
                                        )
                                    )}
                                </Select>
                            </Form.Item>
                            <Form.Item
                                name="stores"
                                label="Магазины"
                                rules={[{ required: true, message: '' }]}
                            >
                                <Select
                                    mode="multiple"
                                    maxTagCount="responsive"
                                    placeholder="Укажите магазины"
                                    allowClear={true}
                                    optionFilterProp="children"
                                    filterOption={(
                                        input: string,
                                        option: { children: string } | undefined
                                    ) =>
                                        option
                                            ? option.children
                                                  .toLowerCase()
                                                  .indexOf(
                                                      input.toLowerCase()
                                                  ) >= 0
                                            : false
                                    }
                                    onChange={(value: string | string[]) => {
                                        //@ts-ignore
                                        if (value.includes('all')) {
                                            let fr = props.filterStores.map(
                                                (param) => param.id
                                            )
                                            // props.setCheckStoresValue(fr)
                                            props.form.setFieldsValue({
                                                store: fr,
                                            })
                                        } else {
                                            // props.setCheckStoresValue(value)
                                        }
                                    }}
                                >
                                    <Option value="all">Выбрать всё</Option>
                                    {props.filterStores.map((param) => (
                                        <Option key={param.id} value={param.id}>
                                            {param.value}
                                        </Option>
                                    ))}
                                </Select>
                            </Form.Item>
                            <Form.Item
                                name="waresGroups"
                                label="Товарные группы"
                                // rules={[{ required: true, message: '' }]}
                            >
                                <Select
                                    mode="multiple"
                                    maxTagCount="responsive"
                                    placeholder="Укажите товарные группы"
                                    allowClear={true}
                                    optionFilterProp="children"
                                    filterOption={(
                                        input: string,
                                        option: { children: string } | undefined
                                    ) =>
                                        option
                                            ? option.children
                                                  .toLowerCase()
                                                  .indexOf(
                                                      input.toLowerCase()
                                                  ) >= 0
                                            : false
                                    }
                                    onChange={(value: string | string[]) => {
                                        //@ts-ignore
                                        if (value.includes('all')) {
                                            let fr =
                                                props.stateCommon.availableWaresGroups.map(
                                                    (param) => param.id
                                                )
                                            props.form.setFieldsValue({
                                                waresGroups: fr,
                                            })
                                        }
                                    }}
                                >
                                    <Option value="all">Выбрать всё</Option>
                                    {props.stateCommon.availableWaresGroups.map(
                                        (param) => (
                                            <Option
                                                key={param.id}
                                                value={param.id}
                                            >
                                                {param.value}
                                            </Option>
                                        )
                                    )}
                                </Select>
                            </Form.Item>
                            <Form.Item
                                name="producers"
                                label="Производители"
                                // rules={[{ required: true, message: '' }]}
                            >
                                <Select
                                    mode="multiple"
                                    maxTagCount="responsive"
                                    placeholder="Укажите производителей"
                                    optionFilterProp="children"
                                    allowClear={true}
                                    filterOption={(
                                        input: string,
                                        option: { children: string } | undefined
                                    ) =>
                                        option
                                            ? option.children
                                                  .toLowerCase()
                                                  .indexOf(
                                                      input.toLowerCase()
                                                  ) >= 0
                                            : false
                                    }
                                    onChange={(value: string | string[]) => {
                                        //@ts-ignore
                                        if (value.includes('all')) {
                                            let fr =
                                                props.stateCommon.availableProducers.map(
                                                    (param) => param.id
                                                )
                                            props.form.setFieldsValue({
                                                producers: fr,
                                            })
                                        }
                                    }}
                                >
                                    <Option value="all">Выбрать всё</Option>
                                    {props.stateCommon.availableProducers.map(
                                        (param) => (
                                            <Option
                                                key={param.id}
                                                value={param.id}
                                            >
                                                {param.value}
                                            </Option>
                                        )
                                    )}
                                </Select>
                            </Form.Item>
                            <Form.Item
                                name="tempMode"
                                label={<span>&deg;Т режим</span>}
                                // rules={[{ required: true, message: '' }]}
                            >
                                <Select
                                    mode="multiple"
                                    maxTagCount="responsive"
                                    placeholder="Укажите температурные режимы"
                                    optionFilterProp="children"
                                    allowClear={true}
                                    filterOption={(
                                        input: string,
                                        option: { children: string } | undefined
                                    ) =>
                                        option
                                            ? option.children
                                                  .toLowerCase()
                                                  .indexOf(
                                                      input.toLowerCase()
                                                  ) >= 0
                                            : false
                                    }
                                    onChange={(value: string | string[]) => {
                                        //@ts-ignore
                                        if (value.includes('all')) {
                                            let fr =
                                                props.stateCommon.availableTempModes.map(
                                                    (param) => param.id
                                                )
                                            props.form.setFieldsValue({
                                                tempMode: fr,
                                            })
                                        }
                                    }}
                                >
                                    <Option value="all">Выбрать всё</Option>
                                    {props.stateCommon.availableTempModes.map(
                                        (param) => (
                                            <Option
                                                key={param.id}
                                                value={param.id}
                                            >
                                                {param.value}
                                            </Option>
                                        )
                                    )}
                                </Select>
                            </Form.Item>
                        </Fragment>
                    )}
                    <Form.Item
                        name="sending"
                        label="Способ отправки"
                        rules={[{ required: true, message: '' }]}
                    >
                        <Select
                            placeholder="Укажите способ отправки"
                            allowClear={true}
                        >
                            {props.sending.map((param) => (
                                <Option key={param.id} value={param.id}>
                                    {param.value}
                                </Option>
                            ))}
                        </Select>
                    </Form.Item>
                    <Form.Item
                        name="periodicity"
                        label="Периодичность поставки"
                        rules={[{ required: true, message: '' }]}
                    >
                        <Input
                            type="number"
                            min="1"
                            addonBefore="каждые"
                            addonAfter="недели"
                        />
                    </Form.Item>

                    <Form.Item
                        name="dayDelivery"
                        label="Дни поставки"
                        rules={[{ required: true, message: '' }]}
                    >
                        <Select
                            mode="multiple"
                            maxTagCount="responsive"
                            placeholder="Укажите дни поставки"
                            optionFilterProp="children"
                            // allowClear={true}
                            //@ts-ignore
                            onSelect={(value: any, option: Option) => {
                                //@ts-ignore
                                if (value.includes('all')) {
                                    props.handleAddFullClick()
                                    let fr = weeksday.map((param) => param.name)
                                    props.form.setFieldsValue({
                                        dayDelivery: fr,
                                    })
                                } else {
                                    props.handleAddClick(value, option.number)
                                }
                            }}
                            onDeselect={(value: any) => {
                                //@ts-ignore
                                props.handleRemoveClick(value)
                            }}
                            onChange={(value: string | string[]) => {
                                props.form.validateFields(['dateFrom'])
                            }}
                        >
                            <Option value="all">Выбрать всё</Option>
                            {weeksday.map((param) => (
                                <Option
                                    key={param.key}
                                    number={param.number}
                                    value={param.name}
                                >
                                    {param.name}
                                </Option>
                            ))}
                        </Select>
                    </Form.Item>
                    <Form.List name="itemsOrderDays">
                        {() =>
                            props.inputList.length ? (
                                <>
                                    <Form.Item
                                        label="Кол-во дней до заказа"
                                        style={{ marginBottom: 0 }}
                                    >
                                        <Space
                                            size={[8, 0]}
                                            direction="horizontal"
                                            wrap
                                        >
                                            {
                                                //@ts-ignore
                                                props.inputList.map(
                                                    (
                                                        value: {
                                                            name: string
                                                            number: number
                                                            orderDays: number
                                                        },
                                                        i:number
                                                    ) => (
                                                        <Form.Item
                                                            name={value.name}
                                                            label={value.name}
                                                            key={value.name}
                                                            className="order-day-item"
                                                            rules={[
                                                                {
                                                                    required:
                                                                        true,
                                                                    message: '',
                                                                },
                                                            ]}
                                                        >
                                                            <Input
                                                                type="number"
                                                                value={
                                                                    value.orderDays
                                                                }
                                                                onChange={(e) =>
                                                                    props.handleInputChange(
                                                                        e,
                                                                        i
                                                                    )
                                                                }
                                                                min="1"
                                                            />
                                                        </Form.Item>
                                                    )
                                                )
                                            }
                                        </Space>
                                    </Form.Item>
                                </>
                            ) : (
                                ''
                            )
                        }
                    </Form.List>

                    <Form.Item
                        name="timeOrder"
                        label="Время заказа, до"
                        rules={[{ required: true, message: '' }]}
                    >
                        <TimePicker
                            style={{ width: '100%' }}
                            locale={locale}
                            format={'HH:mm'}
                        />
                    </Form.Item>

                    <Form.Item
                        name="weekendsOrder"
                        label="Выходные дни для заказа"
                        rules={[{ required: true, message: '' }]}
                    >
                        <Select
                            mode="multiple"
                            maxTagCount="responsive"
                            placeholder="Укажите выходные дни для заказа"
                            optionFilterProp="children"
                            allowClear={true}
                            onChange={(value: string | string[]) => {
                                //@ts-ignore
                                if (value.includes('all')) {
                                    let fr = weeksday.map((param) => param.name)
                                    props.form.setFieldsValue({
                                        weekendsOrder: fr,
                                    })
                                }
                            }}
                        >
                            <Option value="all">Выбрать всё</Option>
                            {weeksday.map((param) => (
                                <Option key={param.key} value={param.name}>
                                    {param.name}
                                </Option>
                            ))}
                        </Select>
                    </Form.Item>
                    <Form.Item
                        name="dateFrom"
                        label="Применить график с"
                        rules={[
                            { required: true, message: '' },
                            ({ getFieldValue }) => ({
                                validator(_, value) {
                                    let dayDelivery =
                                        props.form.getFieldValue('dayDelivery')
                                    if (!value) {
                                        return Promise.resolve()
                                    }
                                    let currentWeekDay = value.format('ddd')
                                    currentWeekDay =
                                        currentWeekDay[0].toUpperCase() +
                                        currentWeekDay.slice(1)
                                    if (
                                        !dayDelivery ||
                                        dayDelivery.includes(currentWeekDay)
                                    ) {
                                        return Promise.resolve()
                                    }

                                    return Promise.reject(
                                        new Error(
                                            'Выберите дату применения графика в соответствии с днями поставок'
                                        )
                                    )
                                },
                            }),
                        ]}
                    >
                        <DatePicker
                            format="DD.MM.YYYY"
                            size="small"
                            style={{ width: '100%' }}
                            locale={locale}
                            disabledDate={(currentDate: Moment) => {
                                let dayDelivery =
                                    props.form.getFieldValue('dayDelivery')
                                let currentWeekDay = currentDate.format('ddd')
                                currentWeekDay =
                                    currentWeekDay[0].toUpperCase() +
                                    currentWeekDay.slice(1)
                                let disabledWeekDay = dayDelivery
                                    ? !dayDelivery.includes(currentWeekDay)
                                    : false
                                return (
                                    currentDate < moment().startOf('day') ||
                                    disabledWeekDay
                                )
                            }}
                        />
                    </Form.Item>
                    <Form.Item
                        name="comment"
                        label="Комментарий"
                        style={{ marginBottom: 0 }}
                    >
                        <TextArea rows={2} />
                    </Form.Item>
                </Spin>
            </Form>
        </Modal>
    )
}
