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
    Switch,
    TimePicker,
} from 'antd'
import { IModalChangeApplicationFormProps, IOptions } from 'types'
import { ReactComponent as ButtonOkWhiteIcon } from 'icons/button_ok_white.svg'
import { ReactComponent as ButtonCancelWhiteIcon } from 'icons/button_cancel_white.svg'
import locale from 'antd/es/date-picker/locale/ru_RU'
import {
    arrWeeksDay,
    getDisabledWeekendsDays,
    getWeekDay,
    getWeekNumber,
} from 'modules/weeksday'
import { Fragment } from 'react'
import moment, { Moment } from 'moment'
import { scheduleDeliveryApi } from 'api/scheduleDelivery/api'
import _ from 'lodash'
import { openNotification } from 'modules/common'

const { Option } = Select
const { TextArea } = Input
const weeksday = arrWeeksDay()

export const ModalChangeApplicationForm: React.FC<
    IModalChangeApplicationFormProps
> = (props) => {
    const closeModal = () => {
        props.setVisible(false)
        // props.setDefaultParameters();
    }
    const { data: responseSending } =
        scheduleDeliveryApi.endpoints.getSending.useQuery(
            props.user.currentSupplier.id,
            { skip: !props.visible }
        )
    const { data: temporaryPeriod } =
        scheduleDeliveryApi.endpoints.getTemporaryPeriod.useQuery()
    const { data: prohibitionRegularPeriod } =
        scheduleDeliveryApi.endpoints.getProhibitionRegularPeriod.useQuery()

    const disabledDate = (currentDate: Moment, getFieldValue: any) => {
        // let ruCurrentDate = currentDate.locale('ru')
        const dayDelivery = getFieldValue('dayDelivery')?.map((i: string) =>
            getWeekNumber(i)
        )
        const currentWeekDay = currentDate.isoWeekday()
        const disabledWeekDay = dayDelivery
            ? !dayDelivery.includes(currentWeekDay)
            : true
        if (getFieldValue('temporarySchedule')) {
            return (
                currentDate < moment().startOf('day') ||
                !currentDate.isBetween(
                    temporaryPeriod?.startDate.moment,
                    temporaryPeriod?.endDate.moment,
                    'days',
                    '[]'
                ) ||
                disabledWeekDay
            )
        } else if (prohibitionRegularPeriod) {
            return (
                currentDate < moment().startOf('day') ||
                currentDate.isBetween(
                    prohibitionRegularPeriod?.startDate.moment,
                    prohibitionRegularPeriod?.endDate.moment,
                    'days',
                    '[]'
                ) ||
                disabledWeekDay
            )
        }
        return currentDate < moment().startOf('day') || disabledWeekDay
    }
    const validatorDate = (value: Moment, getFieldValue: any) => {
        const dayDelivery = getFieldValue('dayDelivery')?.map((i: string) =>
            getWeekNumber(i)
        )
        if (!value) {
            return Promise.resolve()
        }
        const currentWeekDay = value.isoWeekday()
        if (!dayDelivery || dayDelivery.includes(currentWeekDay)) {
            if (getFieldValue('temporarySchedule')) {
                if (
                    value.isBetween(
                        temporaryPeriod?.startDate.moment,
                        temporaryPeriod?.endDate.moment,
                        'days',
                        '[]'
                    )
                ) {
                    return Promise.resolve()
                }
            } else if (prohibitionRegularPeriod) {
                if (
                    !value.isBetween(
                        prohibitionRegularPeriod?.startDate.moment,
                        prohibitionRegularPeriod?.endDate.moment,
                        'days',
                        '[]'
                    )
                ) {
                    return Promise.resolve()
                }
            } else {
                return Promise.resolve()
            }
        }
        return Promise.reject()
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
            forceRender
            title={props.title}
            open={props.visible}
            onCancel={closeModal}
            footer={
                <Space direction="horizontal" size={2}>
                    <Button
                        type="link"
                        key={'preview'}
                        onClick={props.previewClick}
                    >
                        Предварительный просмотр
                    </Button>
                    <Button className="red" key={'close'} onClick={closeModal}>
                        <Space>
                            <ButtonCancelWhiteIcon />
                            Отмена
                        </Space>
                    </Button>
                    <Button
                        className="primary"
                        disabled={props.upsertLoad}
                        key={'save'}
                        onClick={() => props.applyParameters(false)}
                    >
                        <Space>
                            <ButtonOkWhiteIcon />
                            Сохранить
                        </Space>
                    </Button>
                    <Button
                        className="green"
                        disabled={props.upsertLoad}
                        key={'send'}
                        onClick={() => props.applyParameters(true)}
                    >
                        <Space>
                            <ButtonOkWhiteIcon />
                            Сохранить и отправить
                        </Space>
                    </Button>
                </Space>
            }
        >
            <Form
                labelCol={{ span: 7 }}
                form={props.form}
                layout="horizontal"
                size="small"
            >
                <Spin spinning={props.upsertLoad} delay={300}>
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
                                              .indexOf(input.toLowerCase()) >= 0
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
                                        <Option key={param.id} value={param.id}>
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
                                              .indexOf(input.toLowerCase()) >= 0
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
                                        <Option key={param.id} value={param.id}>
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
                                              .indexOf(input.toLowerCase()) >= 0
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
                                            stores: fr,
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
                            rules={[
                                { required: !props.modalEdit, message: '' },
                            ]}
                        >
                            <Select
                                mode="multiple"
                                maxTagCount="responsive"
                                placeholder="Укажите товарные группы"
                                allowClear={true}
                                optionFilterProp="children"
                                disabled={props.modalEdit}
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
                                onChange={(value: string[]) => {
                                    props.changeWaresGroupsForm(value)
                                }}
                            >
                                <Option value="all">Выбрать всё</Option>
                                {props.stateCommon.availableWaresGroups.map(
                                    (param: IOptions) => (
                                        <Option
                                            key={param.id}
                                            value={param.id}
                                            disabled={param.disabled}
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
                            rules={[
                                { required: !props.modalEdit, message: '' },
                            ]}
                        >
                            <Select
                                mode="multiple"
                                maxTagCount="responsive"
                                placeholder="Укажите производителей"
                                optionFilterProp="children"
                                allowClear={true}
                                disabled={props.modalEdit}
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
                                onChange={(value: string[]) => {
                                    props.changeProducersForm(value)
                                }}
                            >
                                <Option value="all">Выбрать всё</Option>
                                {props.stateCommon.availableProducers.map(
                                    (param: IOptions) => (
                                        <Option
                                            key={param.id}
                                            value={param.id}
                                            disabled={param.disabled}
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
                            rules={[
                                { required: !props.modalEdit, message: '' },
                            ]}
                        >
                            <Select
                                mode="multiple"
                                maxTagCount="responsive"
                                placeholder="Укажите температурные режимы"
                                optionFilterProp="children"
                                allowClear={true}
                                disabled={props.modalEdit}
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
                                onChange={(value: string[]) => {
                                    props.changeTempModeForm(value)
                                }}
                            >
                                <Option value="all">Выбрать всё</Option>
                                {props.stateCommon.availableTempModes.map(
                                    (param: IOptions) => (
                                        <Option
                                            key={param.id}
                                            value={param.id}
                                            disabled={param.disabled}
                                        >
                                            {param.value}
                                        </Option>
                                    )
                                )}
                            </Select>
                        </Form.Item>
                    </Fragment>

                    <Form.Item
                        name="sending"
                        label="Способ отправки"
                        rules={[{ required: true, message: '' }]}
                    >
                        <Select
                            placeholder="Укажите способ отправки"
                            allowClear={true}
                        >
                            {responseSending?.data?.map((param) => (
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
                            props.inputList.data?.length ? (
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
                                                props.inputList.data.map(
                                                    (
                                                        value: {
                                                            name: string
                                                            number: number
                                                            orderDays: number
                                                        },
                                                        i: number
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
                                                                ({
                                                                    getFieldValue,
                                                                }) => ({
                                                                    validator(
                                                                        _,
                                                                        valueInput
                                                                    ) {
                                                                        if (
                                                                            !valueInput
                                                                        ) {
                                                                            return Promise.resolve()
                                                                        }
                                                                        const daysDelivery =
                                                                            getFieldValue(
                                                                                'dayDelivery'
                                                                            )
                                                                        const itemsOrderDays =
                                                                            getFieldValue(
                                                                                'itemsOrderDays'
                                                                            )
                                                                        const arrDays =
                                                                            [
                                                                                1,
                                                                                2,
                                                                                3,
                                                                                4,
                                                                                5,
                                                                                6,
                                                                                7,
                                                                            ]
                                                                        let fridayZero =
                                                                            false
                                                                        //{День заказа: [День поставки]}
                                                                        const orderDaySeliveryDays: any =
                                                                            new Object()
                                                                        for (let d in daysDelivery) {
                                                                            const i =
                                                                                daysDelivery[
                                                                                    d
                                                                                ]
                                                                            const deliveryDay =
                                                                                getWeekNumber(
                                                                                    i
                                                                                ) -
                                                                                1
                                                                            const daysBefore =
                                                                                itemsOrderDays[
                                                                                    i
                                                                                ]
                                                                            if (
                                                                                daysBefore
                                                                            ) {
                                                                                if (
                                                                                    deliveryDay ===
                                                                                        4 &&
                                                                                    daysBefore ===
                                                                                        '0'
                                                                                ) {
                                                                                    fridayZero =
                                                                                        true
                                                                                }
                                                                                const orderDay =
                                                                                    arrDays.at(
                                                                                        deliveryDay -
                                                                                            (Number(
                                                                                                daysBefore
                                                                                            ) %
                                                                                                7)
                                                                                    )
                                                                                if (
                                                                                    orderDay
                                                                                ) {
                                                                                    // arrOrderDays.push(orderDay);
                                                                                    orderDaySeliveryDays[
                                                                                        orderDay.toString()
                                                                                    ] =
                                                                                        [
                                                                                            ...(orderDaySeliveryDays[
                                                                                                orderDay
                                                                                            ]
                                                                                                ? orderDaySeliveryDays[
                                                                                                      orderDay
                                                                                                  ]
                                                                                                : []),
                                                                                            i,
                                                                                        ]
                                                                                }
                                                                            }
                                                                        }
                                                                        //@ts-ignore
                                                                        const currentIndex: number =
                                                                            arrDays.at(
                                                                                getWeekNumber(
                                                                                    value.name
                                                                                ) -
                                                                                    1 -
                                                                                    (Number(
                                                                                        valueInput
                                                                                    ) %
                                                                                        7)
                                                                            )
                                                                        const currentDays =
                                                                            orderDaySeliveryDays[
                                                                                currentIndex
                                                                            ]
                                                                        if (
                                                                            currentIndex !==
                                                                                5 &&
                                                                            currentDays.length >
                                                                                1
                                                                        ) {
                                                                            if (
                                                                                currentDays.slice(
                                                                                    -1
                                                                                )[0] ===
                                                                                value.name
                                                                            ) {
                                                                                //выводим ошибку, только на последнем элементе
                                                                                openNotification(
                                                                                    'error',
                                                                                    'Ошибка',
                                                                                    'Недопустимый график поставки. На день заказа ' +
                                                                                        getWeekDay(
                                                                                            currentIndex
                                                                                        ) +
                                                                                        ' приходится более одного дня поставки: ' +
                                                                                        currentDays.join(
                                                                                            ', '
                                                                                        ) +
                                                                                        '. Измените срок поставки'
                                                                                )
                                                                            }
                                                                            return Promise.reject()
                                                                        }
                                                                        if (
                                                                            currentIndex ===
                                                                                5 &&
                                                                            fridayZero &&
                                                                            currentDays.length >
                                                                                1
                                                                        ) {
                                                                            if (
                                                                                currentDays.slice(
                                                                                    -1
                                                                                )[0] ===
                                                                                value.name
                                                                            ) {
                                                                                openNotification(
                                                                                    'error',
                                                                                    'Ошибка',
                                                                                    'Не допустима установка на день заказа ПТ более одного дня поставки при наличии графика ПТ-0'
                                                                                )
                                                                            }
                                                                            return Promise.reject()
                                                                        }

                                                                        if (
                                                                            currentIndex ===
                                                                                5 &&
                                                                            currentDays.length >
                                                                                3
                                                                        ) {
                                                                            if (
                                                                                currentDays.slice(
                                                                                    -1
                                                                                )[0] ===
                                                                                value.name
                                                                            ) {
                                                                                openNotification(
                                                                                    'error',
                                                                                    'Ошибка',
                                                                                    'Недопустимый график поставки. На день заказа ' +
                                                                                        getWeekDay(
                                                                                            currentIndex
                                                                                        ) +
                                                                                        ' приходится более 3 дней поставки: ' +
                                                                                        currentDays.join(
                                                                                            ', '
                                                                                        ) +
                                                                                        '. Измените срок поставки'
                                                                                )
                                                                            }
                                                                            return Promise.reject()
                                                                        }
                                                                        //если с текущим полем все хорошо, нужно перепроверить поля с ошибками
                                                                        const needValidateFields: string[][] =
                                                                            []
                                                                        props.inputList.data.forEach(
                                                                            (
                                                                                i
                                                                            ) => {
                                                                                if (
                                                                                    i.name !==
                                                                                        value.name &&
                                                                                    props.form.getFieldError(
                                                                                        [
                                                                                            'itemsOrderDays',
                                                                                            i.name,
                                                                                        ]
                                                                                    )
                                                                                        .length >
                                                                                        0 &&
                                                                                    props.form.getFieldValue(
                                                                                        [
                                                                                            'itemsOrderDays',
                                                                                            i.name,
                                                                                        ]
                                                                                    ) !==
                                                                                        undefined
                                                                                ) {
                                                                                    needValidateFields.push(
                                                                                        [
                                                                                            'itemsOrderDays',
                                                                                            i.name,
                                                                                        ]
                                                                                    )
                                                                                }
                                                                            }
                                                                        )
                                                                        if (
                                                                            needValidateFields.length >
                                                                            0
                                                                        ) {
                                                                            props.form.validateFields(
                                                                                needValidateFields
                                                                            )
                                                                        }
                                                                        return Promise.resolve()
                                                                    },
                                                                }),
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
                                                                max="99"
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
                        noStyle
                        shouldUpdate={(prevValues, currentValues) =>
                            !(
                                _.isEqual(
                                    prevValues.itemsOrderDays,
                                    currentValues.itemsOrderDays
                                ) ||
                                _.isEqual(
                                    prevValues.dayDelivery,
                                    currentValues.dayDelivery
                                )
                            )
                        }
                    >
                        {({ getFieldValue }) => (
                            // {const t = getDisabledWeekendsDays(getFieldValue("itemsOrderDays"))}
                            <Form.Item
                                name="weekendsOrder"
                                label="Выходные дни для заказа"
                                // hasFeedback
                                rules={[
                                    ({ getFieldValue }) => ({
                                        validator(_, value) {
                                            const arrDisabled =
                                                getDisabledWeekendsDays(
                                                    getFieldValue(
                                                        'itemsOrderDays'
                                                    ),
                                                    getFieldValue('dayDelivery')
                                                )
                                            if (
                                                !value ||
                                                !value.some((v: string) =>
                                                    arrDisabled.includes(v)
                                                )
                                            ) {
                                                return Promise.resolve()
                                            }
                                            return Promise.reject(
                                                new Error(
                                                    'Выходные дни пересекаются с днями заказа'
                                                )
                                            )
                                        },
                                    }),
                                ]}
                                // rules={[{ required: true, message: "" }]}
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
                                            let fr = weeksday.map(
                                                (param) => param.name
                                            )
                                            props.form.setFieldsValue({
                                                weekendsOrder: fr,
                                            })
                                        }
                                    }}
                                >
                                    <Option value="all">Выбрать всё</Option>
                                    {weeksday.map((param) => (
                                        <Option
                                            key={param.key}
                                            value={param.name}
                                            disabled={getDisabledWeekendsDays(
                                                getFieldValue('itemsOrderDays'),
                                                getFieldValue('dayDelivery')
                                            ).includes(param.name)}
                                        >
                                            {param.name}
                                        </Option>
                                    ))}
                                </Select>
                            </Form.Item>
                        )}
                    </Form.Item>
                    {temporaryPeriod ? (
                        <Form.Item
                            name="temporarySchedule"
                            label="Временный график"
                            valuePropName="checked"
                            colon={false}
                        >
                            <Switch
                                className="switch-crash"
                                defaultChecked={false}
                                disabled={props.modalEdit}
                            />
                        </Form.Item>
                    ) : (
                        ''
                    )}
                    <Form.Item
                        noStyle
                        shouldUpdate={(prevValues, currentValues) =>
                            prevValues.temporarySchedule !==
                                currentValues.temporarySchedule ||
                            prevValues.dayDelivery !== currentValues.dayDelivery
                        }
                    >
                        {({ getFieldValue }) => (
                            <Form.Item
                                name="dateFrom"
                                label="Применить график с"
                                help={
                                    !getFieldValue('temporarySchedule') &&
                                    prohibitionRegularPeriod
                                        ? 'Установлен запрет на изменение графиков в период: ' +
                                          prohibitionRegularPeriod?.startDate.moment.format(
                                              'DD.MM.YYYY'
                                          ) +
                                          ' - ' +
                                          prohibitionRegularPeriod?.endDate.moment.format(
                                              'DD.MM.YYYY'
                                          )
                                        : ''
                                }
                                rules={[
                                    { required: true, message: '' },
                                    ({ getFieldValue }) => ({
                                        validator(_, value) {
                                            return validatorDate(
                                                value,
                                                getFieldValue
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
                                    // disabledDate={(currentDate: Moment) => {
                                    //   return disabledDate(currentDate, getFieldValue);
                                    // }}
                                />
                            </Form.Item>
                        )}
                    </Form.Item>
                    {temporaryPeriod ? (
                        //Поле окончание графиков - действует только, если заполнен интервал временных графиков в 1с и поставлена галочка Временный график temporarySchedule
                        <Form.Item
                            noStyle
                            shouldUpdate={(prevValues, currentValues) =>
                                prevValues.temporarySchedule !==
                                currentValues.temporarySchedule
                            }
                        >
                            {({ getFieldValue }) => (
                                <Form.Item
                                    name="dateTo"
                                    label="Действует по"
                                    help={
                                        getFieldValue('temporarySchedule')
                                            ? 'Доступный период для временного графика: ' +
                                              temporaryPeriod?.startDate.moment.format(
                                                  'DD.MM.YYYY'
                                              ) +
                                              ' - ' +
                                              temporaryPeriod?.endDate.moment.format(
                                                  'DD.MM.YYYY'
                                              )
                                            : ''
                                    }
                                    rules={[
                                        {
                                            required:
                                                getFieldValue(
                                                    'temporarySchedule'
                                                ),
                                            message: '',
                                        },
                                        ({ getFieldValue }) => ({
                                            validator(_, value) {
                                                // return validatorDate(value, getFieldValue);
                                                if (
                                                    getFieldValue(
                                                        'temporarySchedule'
                                                    )
                                                ) {
                                                    if (
                                                        value.isBetween(
                                                            getFieldValue(
                                                                'dateFrom'
                                                            )
                                                                ? getFieldValue(
                                                                      'dateFrom'
                                                                  )
                                                                : temporaryPeriod
                                                                      ?.startDate
                                                                      .moment,
                                                            temporaryPeriod
                                                                ?.endDate
                                                                .moment,
                                                            'days',
                                                            '[]'
                                                        )
                                                    ) {
                                                        return Promise.resolve()
                                                    }
                                                } else {
                                                    return Promise.resolve()
                                                }
                                                return Promise.reject()
                                            },
                                        }),
                                    ]}
                                >
                                    <DatePicker
                                        format="DD.MM.YYYY"
                                        disabled={
                                            !getFieldValue('temporarySchedule')
                                        }
                                        defaultPickerValue={
                                            temporaryPeriod?.startDate.moment
                                        }
                                        style={{ width: '100%' }}
                                        size="small"
                                        locale={locale}
                                        // disabledDate={(currentDate: Moment) => {
                                        //     // return disabledDate(currentDate, getFieldValue);

                                        //     if (
                                        //         getFieldValue(
                                        //             'temporarySchedule'
                                        //         )
                                        //     ) {
                                        //         return (
                                        //             currentDate <
                                        //                 moment().startOf(
                                        //                     'day'
                                        //                 ) ||
                                        //             !currentDate.isBetween(
                                        //                 getFieldValue(
                                        //                     'dateFrom'
                                        //                 )
                                        //                     ? getFieldValue(
                                        //                           'dateFrom'
                                        //                       )
                                        //                     : temporaryPeriod
                                        //                           ?.startDate
                                        //                           .moment,
                                        //                 temporaryPeriod?.endDate
                                        //                     .moment,
                                        //                 'days',
                                        //                 '[]'
                                        //             )
                                        //         )
                                        //     }
                                        //     return false
                                        // }}
                                    />
                                </Form.Item>
                            )}
                        </Form.Item>
                    ) : (
                        ''
                    )}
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
