/* eslint-disable */
import "../styles.css"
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
} from "antd"
import { DateFormat, IModalChangeApplicationFormProps, IOptions } from "types"
import { ReactComponent as ModalCloseIcon } from "icons/cancel.svg"
import locale from "antd/es/date-picker/locale/ru_RU"
import { arrWeeksDay, getWeekDay, getWeekNumber } from "modules/weeksday"
import dayjs, { Dayjs } from "dayjs"
import { scheduleDeliveryApi } from "api/scheduleDelivery/api"
import _ from "lodash"
import { openNotification } from "modules/common"
import { TitleModal } from "components/ui/titleModal/titleModal"
import "./styles.css"
import { BaseButton } from "components/ui/BaseButton/BaseButton"
import { ButtonDashed } from "components/ui/buttonDashed/buttonDashed"
import { Divider } from "antd/lib"
import { RuleObject } from "antd/es/form"
import { FC } from "react"
import {
    calcDeliveryFromOrder,
    calcOrderFromDelivery,
    convertDeliveryTimeToFieldsValue,
} from "./utils"
import { IDeliveryTimeList } from "containers/services/scheduleDelivery/body/upsertApplication"
import { REQUIRED_FIELD_MESSAGE } from "const/constants"

const { Option } = Select

const { TextArea } = Input
const weeksday = arrWeeksDay()

const DAYS_ARR = [1, 2, 3, 4, 5, 6, 7]

export const ModalChangeApplicationForm: FC<
    IModalChangeApplicationFormProps
> = (props) => {
    const { data: responseSending } =
        scheduleDeliveryApi.endpoints.getSending.useQuery(
            props.user.currentSupplier.id,
            { skip: !props.visible }
        )
    const { data: temporaryPeriod } =
        scheduleDeliveryApi.endpoints.getTemporaryPeriod.useQuery()
    const { data: prohibitionRegularPeriod } =
        scheduleDeliveryApi.endpoints.getProhibitionRegularPeriod.useQuery()

    const closeModal = () => {
        props.setVisible(false)
        // props.setDefaultParameters();
    }

    const disabledDate = (currentDate: Dayjs, getFieldValue: any) => {
        // let ruCurrentDate = currentDate.locale('ru')
        const dayDelivery = getFieldValue("dayDelivery")?.map((i: string) =>
            getWeekNumber(i)
        )
        const currentWeekDay = currentDate.isoWeekday()
        const disabledWeekDay = dayDelivery
            ? !dayDelivery.includes(currentWeekDay)
            : true
        if (getFieldValue("temporarySchedule")) {
            return (
                currentDate < dayjs().startOf("day") ||
                !currentDate.isBetween(
                    temporaryPeriod?.startDate.dayjs,
                    temporaryPeriod?.endDate.dayjs,
                    "days",
                    "[]"
                ) ||
                disabledWeekDay
            )
        } else if (prohibitionRegularPeriod) {
            return (
                currentDate < dayjs().startOf("day") ||
                currentDate.isBetween(
                    prohibitionRegularPeriod?.startDate.dayjs,
                    prohibitionRegularPeriod?.endDate.dayjs,
                    "days",
                    "[]"
                ) ||
                disabledWeekDay
            )
        }
        return currentDate < dayjs().startOf("day") || disabledWeekDay
    }
    const validatorDate = (value: Dayjs, getFieldValue: any) => {
        const dayDelivery = getFieldValue("dayDelivery")?.map((i: string) =>
            getWeekNumber(i)
        )
        if (!value) {
            return Promise.resolve()
        }
        const currentWeekDay = value.isoWeekday()
        if (!dayDelivery || dayDelivery.includes(currentWeekDay)) {
            if (getFieldValue("temporarySchedule")) {
                if (
                    value.isBetween(
                        temporaryPeriod?.startDate.dayjs,
                        temporaryPeriod?.endDate.dayjs,
                        "days",
                        "[]"
                    )
                ) {
                    return Promise.resolve()
                }
            } else if (prohibitionRegularPeriod) {
                if (
                    !value.isBetween(
                        prohibitionRegularPeriod?.startDate.dayjs,
                        prohibitionRegularPeriod?.endDate.dayjs,
                        "days",
                        "[]"
                    )
                ) {
                    return Promise.resolve()
                }
            } else {
                return Promise.resolve()
            }
        }
        return Promise.reject(
            new Error("Измените дату применения графика поставки")
        )
    }

    const handleChangeDayOrderOrDelivery = (
        deliveryTimeList: IDeliveryTimeList[],
        index: number,
        newValue: string,
        lockedBy: string
    ) => {
        const list = [...deliveryTimeList]
        list[index].orderDays = Number(newValue)

        const itemsOrderDays = convertDeliveryTimeToFieldsValue(list)

        if (lockedBy === "delivery") {
            const { dayOrder, infoAboutDelivery } = calcOrderFromDelivery(
                props.form.getFieldValue("dayDelivery"),
                itemsOrderDays
            )
            props.form.validateFields(["dayOrder"])
            props.form.setFieldsValue({ dayOrder })
            props.setInfoAboutDelivery(infoAboutDelivery)
        }

        if (lockedBy === "order") {
            const { dayDelivery, infoAboutDelivery } = calcDeliveryFromOrder(
                props.form.getFieldValue("dayOrder"),
                itemsOrderDays
            )
            props.form.setFieldsValue({ dayDelivery })
            props.setInfoAboutDelivery(infoAboutDelivery)
        }
    }

    return (
        <Modal
            className="modal chg-application ModalChangeApplicationForm"
            width="700px"
            styles={{ body: { overflowY: "auto" } }}
            centered
            keyboard
            maskClosable={false}
            getContainer={false}
            forceRender
            title={<TitleModal text={props.title} />}
            open={props.visible}
            onCancel={closeModal}
            closeIcon={<ModalCloseIcon />}
            footer={
                <div className="ModalChangeApplicationForm__footer">
                    <Button
                        type="link"
                        key={"preview"}
                        onClick={props.previewClick}
                    >
                        Предварительный просмотр
                    </Button>
                    <div className="ModalChangeApplicationForm__footer-container">
                        <ButtonDashed
                            text="Отмена"
                            onClick={closeModal}
                            key="close"
                        />
                        <BaseButton
                            key="save"
                            text="Сохранить"
                            type="button"
                            onClick={() => props.applyParameters(false)}
                            disabled={props.upsertLoad}
                        />
                        <BaseButton
                            key="send"
                            text="Сохранить и отправить"
                            type="button"
                            onClick={() => props.applyParameters(true)}
                            disabled={props.upsertLoad}
                        />
                    </div>
                </div>
            }
        >
            <Form
                labelCol={{ span: 8 }}
                form={props.form}
                layout="horizontal"
                size="small"
            >
                <Spin spinning={props.upsertLoad} delay={300}>
                    <Form.Item
                        className="ModalChangeApplicationForm__item"
                        name="formats"
                        label={
                            <p className="ModalChangeApplicationForm__subtitle">
                                Форматы
                            </p>
                        }
                        rules={[{ required: true, message: "" }]}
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
                                if (value.includes("all")) {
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
                            {props.stateCommon.availableFormats.map((param) => (
                                <Option key={param.id} value={param.id}>
                                    {param.id
                                        ? param.value
                                        : "Формат не настроен"}
                                </Option>
                            ))}
                        </Select>
                    </Form.Item>
                    <Form.Item
                        className="ModalChangeApplicationForm__item"
                        name="cities"
                        label={
                            <p className="ModalChangeApplicationForm__subtitle">
                                Города
                            </p>
                        }
                        rules={[{ required: true, message: "" }]}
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
                                if (value.includes("all")) {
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
                            {props.stateCommon.availableCities.map((param) => (
                                <Option key={param.id} value={param.id}>
                                    {param.id
                                        ? param.value
                                        : "Город неопределен"}
                                </Option>
                            ))}
                        </Select>
                    </Form.Item>
                    <Form.Item
                        className="ModalChangeApplicationForm__item"
                        name="stores"
                        label={
                            <p className="ModalChangeApplicationForm__subtitle">
                                Магазины
                            </p>
                        }
                        rules={[{ required: true, message: "" }]}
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
                                if (value.includes("all")) {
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
                        className="ModalChangeApplicationForm__item ModalChangeApplicationForm__item_errParent"
                        name="waresGroups"
                        label={
                            <p className="ModalChangeApplicationForm__subtitle">
                                Товарные группы
                            </p>
                        }
                        rules={[
                            {
                                required: !props.modalEdit,
                                message: REQUIRED_FIELD_MESSAGE,
                            },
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
                        className="ModalChangeApplicationForm__item ModalChangeApplicationForm__item_errParent"
                        name="producers"
                        label={
                            <p className="ModalChangeApplicationForm__subtitle">
                                Производители
                            </p>
                        }
                        rules={[
                            {
                                required: !props.modalEdit,
                                message: REQUIRED_FIELD_MESSAGE,
                            },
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
                        className="ModalChangeApplicationForm__item ModalChangeApplicationForm__item_errParent"
                        name="tempMode"
                        label={
                            <p className="ModalChangeApplicationForm__subtitle">
                                &deg;Т режим
                            </p>
                        }
                        rules={[
                            {
                                required: !props.modalEdit,
                                message: REQUIRED_FIELD_MESSAGE,
                            },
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
                    <Form.Item
                        className="ModalChangeApplicationForm__item ModalChangeApplicationForm__item_errParent"
                        name="sending"
                        label={
                            <p className="ModalChangeApplicationForm__subtitle">
                                Способ отправки
                            </p>
                        }
                        rules={[
                            { required: true, message: REQUIRED_FIELD_MESSAGE },
                        ]}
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
                        className="ModalChangeApplicationForm__item ModalChangeApplicationForm__item_errParent"
                        name="periodicity"
                        label={
                            <p className="ModalChangeApplicationForm__subtitle">
                                Периодичность поставки
                            </p>
                        }
                        rules={[
                            { required: true, message: REQUIRED_FIELD_MESSAGE },
                        ]}
                    >
                        <Input
                            type="number"
                            min="1"
                            addonBefore="каждые"
                            addonAfter="недели"
                        />
                    </Form.Item>
                    <Form.Item
                        className="ModalChangeApplicationForm__item"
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
                            <Form.Item
                                name="weekendsOrder"
                                label={
                                    <p className="ModalChangeApplicationForm__subtitle">
                                        Выходные дни для заказа
                                    </p>
                                }
                                className="ModalChangeApplicationForm__item_errParent"
                                dependencies={["dayOrder"]}
                                rules={[
                                    ({ getFieldValue }) => ({
                                        validator(_, value) {
                                            const arrDisabled =
                                                getFieldValue("dayOrder") || []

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
                                                    "Выходные дни пересекаются с днями заказа"
                                                )
                                            )
                                        },
                                    }),
                                ]}
                            >
                                <Select
                                    mode="multiple"
                                    maxTagCount="responsive"
                                    placeholder="Укажите выходные дни для заказа"
                                    optionFilterProp="children"
                                    allowClear={true}
                                    onChange={(value: string | string[]) => {
                                        //@ts-ignore
                                        if (value.includes("all")) {
                                            const fr = weeksday.map(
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
                                            disabled={(
                                                getFieldValue("dayOrder") || []
                                            )?.includes(param.name)}
                                        >
                                            {param.name}
                                        </Option>
                                    ))}
                                </Select>
                            </Form.Item>
                        )}
                    </Form.Item>
                    <Form.Item
                        className="ModalChangeApplicationForm__item ModalChangeApplicationForm__item_errParent"
                        name="dayOrder"
                        label={
                            <p className="ModalChangeApplicationForm__subtitle">
                                Дни заказа
                            </p>
                        }
                        rules={[
                            { required: true, message: REQUIRED_FIELD_MESSAGE },
                            ({ getFieldValue }) => ({
                                validator(_) {
                                    const weekends: string[] =
                                        getFieldValue("weekendsOrder") ?? []
                                    const selected: string[] =
                                        getFieldValue("dayOrder") ?? []

                                    const conflict = selected.find((d) =>
                                        weekends.includes(d)
                                    )
                                    if (conflict) {
                                        openNotification(
                                            "error",
                                            "Ошибка",
                                            "День заказа не может совпадать с выходным. Измените выходной день или выберите другой день заказа"
                                        )
                                        return Promise.reject()
                                    }
                                    return Promise.resolve()
                                },
                            }),
                        ]}
                    >
                        <Select
                            mode="multiple"
                            maxTagCount="responsive"
                            placeholder="Укажите дни заказа"
                            optionFilterProp="children"
                            disabled={props.lockedBy === "delivery"}
                            //@ts-ignore
                            onSelect={(value: any, option: Option) => {
                                //@ts-ignore
                                if (value.includes("all")) {
                                    const fr = weeksday.map(
                                        (param) => param.name
                                    )
                                    props.handleAddFullClick("order", fr)
                                    props.form.setFieldsValue({ dayOrder: fr })
                                } else {
                                    props.handleAddClick(
                                        value,
                                        option.number,
                                        "order"
                                    )
                                }
                            }}
                            onDeselect={(value) =>
                                props.handleRemoveClick(value, "order")
                            }
                            onChange={(value) => {
                                props.setLockedBy(value.length ? "order" : null)
                                props.form.validateFields(["dateFrom"])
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
                                <Form.Item
                                    className="ModalChangeApplicationForm__item"
                                    label={
                                        <p className="ModalChangeApplicationForm__subtitle">
                                            Срок поставки
                                        </p>
                                    }
                                    style={{ marginBottom: 0 }}
                                >
                                    <Space
                                        size={[8, 0]}
                                        direction="horizontal"
                                        wrap
                                    >
                                        {
                                            // @ts-ignore
                                            props.inputList.data.map(
                                                (
                                                    value: IDeliveryTimeList,
                                                    i: number,
                                                    inputList
                                                ) => (
                                                    <Form.Item
                                                        name={value.name}
                                                        label={
                                                            <p className="ModalChangeApplicationForm__subtitle">
                                                                {value.name}
                                                            </p>
                                                        }
                                                        key={value.name}
                                                        dependencies={[
                                                            "itemsOrderDays",
                                                            "dayDelivery",
                                                            "dayOrder",
                                                        ]}
                                                        className="order-day-item ModalChangeApplicationForm__item ModalChangeApplicationForm__item_errParent"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message: "",
                                                            },
                                                            ({
                                                                getFieldValue,
                                                            }: any) => ({
                                                                validator(
                                                                    _: RuleObject,
                                                                    valueInput: number
                                                                ) {
                                                                    if (
                                                                        !valueInput
                                                                    ) {
                                                                        return Promise.resolve()
                                                                    }

                                                                    const daysDelivery =
                                                                        getFieldValue(
                                                                            "dayDelivery"
                                                                        )
                                                                    const daysOrder =
                                                                        getFieldValue(
                                                                            "dayOrder"
                                                                        )
                                                                    const currDays =
                                                                        props.lockedBy ===
                                                                        "delivery"
                                                                            ? daysDelivery
                                                                            : daysOrder

                                                                    const itemsOrderDays =
                                                                        getFieldValue(
                                                                            "itemsOrderDays"
                                                                        )

                                                                    let fridayZero =
                                                                        false
                                                                    //{День заказа: [День поставки]}
                                                                    const orderDaySeliveryDays: any =
                                                                        {}

                                                                    for (let d in currDays) {
                                                                        const i =
                                                                            currDays[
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
                                                                                    "0"
                                                                            ) {
                                                                                fridayZero =
                                                                                    true
                                                                            }

                                                                            const orderDay =
                                                                                DAYS_ARR.at(
                                                                                    deliveryDay -
                                                                                        (Number(
                                                                                            daysBefore
                                                                                        ) %
                                                                                            7)
                                                                                )

                                                                            if (
                                                                                orderDay
                                                                            ) {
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
                                                                        DAYS_ARR.at(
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
                                                                            1 &&
                                                                        props.lockedBy ===
                                                                            "delivery"
                                                                    ) {
                                                                        openNotification(
                                                                            "error",
                                                                            "Ошибка",
                                                                            "Недопустимый график поставки. На день заказа " +
                                                                                getWeekDay(
                                                                                    currentIndex
                                                                                ) +
                                                                                " приходится более одного дня поставки: " +
                                                                                currentDays.join(
                                                                                    ", "
                                                                                ) +
                                                                                ". Измените срок поставки"
                                                                        )

                                                                        return Promise.reject()
                                                                    }
                                                                    if (
                                                                        currentIndex ===
                                                                            5 &&
                                                                        fridayZero &&
                                                                        currentDays.length >
                                                                            1 &&
                                                                        props.lockedBy ===
                                                                            "delivery"
                                                                    ) {
                                                                        if (
                                                                            currentDays.slice(
                                                                                -1
                                                                            )[0] ===
                                                                            value.name
                                                                        ) {
                                                                            openNotification(
                                                                                "error",
                                                                                "Ошибка",
                                                                                "Не допустима установка на день заказа ПТ более одного дня поставки при наличии графика ПТ-0"
                                                                            )
                                                                        }
                                                                        return Promise.reject()
                                                                    }

                                                                    if (
                                                                        currentIndex ===
                                                                            5 &&
                                                                        currentDays.length >
                                                                            3 &&
                                                                        props.lockedBy ===
                                                                            "delivery"
                                                                    ) {
                                                                        if (
                                                                            currentDays.slice(
                                                                                -1
                                                                            )[0] ===
                                                                            value.name
                                                                        ) {
                                                                            openNotification(
                                                                                "error",
                                                                                "Ошибка",
                                                                                "Недопустимый график поставки. На день заказа " +
                                                                                    getWeekDay(
                                                                                        currentIndex
                                                                                    ) +
                                                                                    " приходится более 3 дней поставки: " +
                                                                                    currentDays.join(
                                                                                        ", "
                                                                                    ) +
                                                                                    ". Измените срок поставки"
                                                                            )
                                                                        }
                                                                        return Promise.reject()
                                                                    }
                                                                    //если с текущим полем все хорошо, нужно перепроверить поля с ошибками
                                                                    const needValidateFields: string[][] =
                                                                        []
                                                                    props.inputList.data.forEach(
                                                                        (i) => {
                                                                            if (
                                                                                i.name !==
                                                                                    value.name &&
                                                                                props.form.getFieldError(
                                                                                    [
                                                                                        "itemsOrderDays",
                                                                                        i.name,
                                                                                    ]
                                                                                )
                                                                                    .length >
                                                                                    0 &&
                                                                                props.form.getFieldValue(
                                                                                    [
                                                                                        "itemsOrderDays",
                                                                                        i.name,
                                                                                    ]
                                                                                ) !==
                                                                                    undefined
                                                                            ) {
                                                                                needValidateFields.push(
                                                                                    [
                                                                                        "itemsOrderDays",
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
                                                            onChange={(e) => {
                                                                handleChangeDayOrderOrDelivery(
                                                                    inputList,
                                                                    i,
                                                                    e.target
                                                                        .value,
                                                                    props.lockedBy ||
                                                                        ""
                                                                )
                                                                props.handleInputChange(
                                                                    e,
                                                                    i
                                                                )
                                                            }}
                                                            min="1"
                                                            max="999"
                                                        />
                                                    </Form.Item>
                                                )
                                            )
                                        }
                                    </Space>
                                </Form.Item>
                            ) : (
                                ""
                            )
                        }
                    </Form.List>
                    <Form.Item
                        className="ModalChangeApplicationForm__item ModalChangeApplicationForm__item_errParent"
                        name="dayDelivery"
                        label={
                            <p className="ModalChangeApplicationForm__subtitle">
                                Дни поставки
                            </p>
                        }
                        rules={[
                            { required: true, message: REQUIRED_FIELD_MESSAGE },
                        ]}
                    >
                        <Select
                            mode="multiple"
                            maxTagCount="responsive"
                            placeholder="Укажите дни поставки"
                            optionFilterProp="children"
                            disabled={props.lockedBy === "order"}
                            //@ts-ignore
                            onSelect={(value: any, option: Option) => {
                                //@ts-ignore
                                if (value.includes("all")) {
                                    const fr = weeksday.map(
                                        (param) => param.name
                                    )
                                    props.handleAddFullClick("delivery", fr)
                                    props.form.setFieldsValue({
                                        dayDelivery: fr,
                                    })
                                } else {
                                    props.handleAddClick(
                                        value,
                                        option.number,
                                        "delivery"
                                    )
                                }
                            }}
                            onDeselect={(value: string) =>
                                props.handleRemoveClick(value, "delivery")
                            }
                            onChange={(value: string | string[]) => {
                                props.setLockedBy(
                                    value.length ? "delivery" : null
                                )
                                props.form.validateFields(["dateFrom"])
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
                    <Form.Item
                        className="ModalChangeApplicationForm__item ModalChangeApplicationForm__item_errParent"
                        name="timeOrder"
                        label={
                            <p className="ModalChangeApplicationForm__subtitle">
                                Время заказа, до
                            </p>
                        }
                        rules={[
                            { required: true, message: REQUIRED_FIELD_MESSAGE },
                        ]}
                    >
                        <TimePicker
                            style={{ width: "100%" }}
                            locale={locale}
                            format={"HH:mm"}
                        />
                    </Form.Item>

                    {temporaryPeriod ? (
                        <Form.Item
                            className="ModalChangeApplicationForm__item"
                            name="temporarySchedule"
                            label={
                                <p className="ModalChangeApplicationForm__subtitle">
                                    Временный график
                                </p>
                            }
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
                        ""
                    )}
                    <Form.Item
                        className="ModalChangeApplicationForm__item"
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
                                label={
                                    <p className="ModalChangeApplicationForm__subtitle ModalChangeApplicationForm__whiteSpace">
                                        Применить график с даты поставки
                                    </p>
                                }
                                help={
                                    !getFieldValue("temporarySchedule") &&
                                    prohibitionRegularPeriod
                                        ? "Установлен запрет на изменение графиков в период: " +
                                          prohibitionRegularPeriod?.startDate.dayjs.format(
                                              "DD.MM.YYYY"
                                          ) +
                                          " - " +
                                          prohibitionRegularPeriod?.endDate.dayjs.format(
                                              "DD.MM.YYYY"
                                          )
                                        : ""
                                }
                                rules={[
                                    {
                                        required: true,
                                        message:
                                            "Укажите дату применения графика поставки",
                                    },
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
                                    format={DateFormat.toStringDDDot}
                                    size="small"
                                    style={{ width: "100%" }}
                                    locale={locale}
                                    disabledDate={(currentDate: Dayjs) => {
                                        return disabledDate(
                                            currentDate,
                                            getFieldValue
                                        )
                                    }}
                                />
                            </Form.Item>
                        )}
                    </Form.Item>
                    {temporaryPeriod ? (
                        // Поле окончание графиков - действует только, если заполнен интервал временных графиков в 1с и поставлена галочка Временный график temporarySchedule
                        <Form.Item
                            className="ModalChangeApplicationForm__item"
                            noStyle
                            shouldUpdate={(prevValues, currentValues) =>
                                prevValues.temporarySchedule !==
                                currentValues.temporarySchedule
                            }
                        >
                            {({ getFieldValue }) => (
                                <Form.Item
                                    name="dateTo"
                                    label={
                                        <p className="ModalChangeApplicationForm__subtitle">
                                            Действует по
                                        </p>
                                    }
                                    help={
                                        getFieldValue("temporarySchedule")
                                            ? "Доступный период для временного графика: " +
                                              temporaryPeriod?.startDate.dayjs.format(
                                                  "DD.MM.YYYY"
                                              ) +
                                              " - " +
                                              temporaryPeriod?.endDate.dayjs.format(
                                                  "DD.MM.YYYY"
                                              )
                                            : ""
                                    }
                                    rules={[
                                        {
                                            required:
                                                getFieldValue(
                                                    "temporarySchedule"
                                                ),
                                            message: "",
                                        },
                                        ({ getFieldValue }) => ({
                                            validator(_, value) {
                                                // return validatorDate(value, getFieldValue);
                                                if (
                                                    getFieldValue(
                                                        "temporarySchedule"
                                                    )
                                                ) {
                                                    if (
                                                        value.isBetween(
                                                            getFieldValue(
                                                                "dateFrom"
                                                            )
                                                                ? getFieldValue(
                                                                      "dateFrom"
                                                                  )
                                                                : temporaryPeriod
                                                                      ?.startDate
                                                                      .dayjs,
                                                            temporaryPeriod
                                                                ?.endDate.dayjs,
                                                            "days",
                                                            "[]"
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
                                        format={DateFormat.toStringDDDot}
                                        disabled={
                                            !getFieldValue("temporarySchedule")
                                        }
                                        defaultPickerValue={
                                            temporaryPeriod?.startDate.dayjs
                                        }
                                        style={{ width: "100%" }}
                                        size="small"
                                        locale={locale}
                                        disabledDate={(currentDate: Dayjs) => {
                                            // return disabledDate(currentDate, getFieldValue);

                                            if (
                                                getFieldValue(
                                                    "temporarySchedule"
                                                )
                                            ) {
                                                return (
                                                    currentDate <
                                                        dayjs().startOf(
                                                            "day"
                                                        ) ||
                                                    !currentDate.isBetween(
                                                        getFieldValue(
                                                            "dateFrom"
                                                        )
                                                            ? getFieldValue(
                                                                  "dateFrom"
                                                              )
                                                            : temporaryPeriod
                                                                  ?.startDate
                                                                  .dayjs,
                                                        temporaryPeriod?.endDate
                                                            .dayjs,
                                                        "days",
                                                        "[]"
                                                    )
                                                )
                                            }
                                            return false
                                        }}
                                    />
                                </Form.Item>
                            )}
                        </Form.Item>
                    ) : (
                        ""
                    )}
                    <Form.Item
                        className="ModalChangeApplicationForm__item"
                        name="comment"
                        label={
                            <p className="ModalChangeApplicationForm__subtitle">
                                Комментарий
                            </p>
                        }
                        style={{ marginBottom: 0 }}
                    >
                        <TextArea rows={2} />
                    </Form.Item>
                    <Divider
                        style={{
                            borderColor: "var(--COLOR_ITEMS-FIRST)",
                            fontSize: "12px",
                        }}
                    >
                        Предварительная информация
                    </Divider>
                    <Form.Item
                        className="ModalChangeApplicationForm__item"
                        name="deliveryDays"
                        label={
                            <p className="ModalChangeApplicationForm__subtitle">
                                Даты заказа
                            </p>
                        }
                    >
                        <p className="ModalChangeApplicationForm__subtitleValue">
                            {props.deliveryDaysLine}
                        </p>
                    </Form.Item>
                    <Form.Item
                        className="ModalChangeApplicationForm__item"
                        name="nearestDelivery"
                        label={
                            <p className="ModalChangeApplicationForm__subtitle">
                                Ближайшая дата заказа
                            </p>
                        }
                    >
                        <p className="ModalChangeApplicationForm__subtitleValue">
                            {props.nearestDelivery}
                        </p>
                    </Form.Item>
                </Spin>
            </Form>
        </Modal>
    )
}
