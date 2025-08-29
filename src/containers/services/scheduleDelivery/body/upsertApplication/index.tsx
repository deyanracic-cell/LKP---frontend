/* eslint-disable */

import { ChangeEvent, FC, useCallback, useEffect, useState } from "react"
import { Form } from "antd"
import {
    IAvailableStores,
    IModalChangeApplicationContainerProps,
    NotCompareWithInitial,
    IScheduleInitialModalContent,
    IScheduleDeliveryDays,
    IValue,
    IOptions,
    DateFormat,
    IInfoAboutDelivery,
} from "types"
import { ModalChangeApplicationForm } from "components/services/scheduleDelivery/body/upsertApplication"
import { openNotification } from "modules/common"
import { useSelector } from "react-redux"
import { IRootState } from "redux/reducers/state"
import { arrWeeksDay } from "modules/weeksday"
import _ from "lodash"
import { commonActions, scheduleDeliveryActions } from "redux/actions"
import {
    IScheduleApplicationDataAddApi,
    IApplicationAddRequest,
    IPossibleOptions,
} from "api/scheduleDelivery/types"
import { scheduleDeliveryApi } from "api/scheduleDelivery/api"
import dayjs from "dayjs"
import { useAppDispatch } from "redux/store"
import { calculateDeliveryDays } from "./utils"
import {
    calcDeliveryFromOrder,
    calcOrderFromDelivery,
    convertDeliveryDaysToFieldsValue,
    convertDeliveryTimeToFieldsValue,
} from "components/services/scheduleDelivery/body/upsertApplication/utils"

const weeksday = arrWeeksDay()

export interface IDeliveryTimeList {
    name: string
    number: number
    orderDays: number
}

export interface IItemsOrderDays {
    [key: string]: string
}

export const ModalChangeApplicationContainer: FC<
    IModalChangeApplicationContainerProps
> = (props) => {
    const dispatch = useAppDispatch()
    const [form] = Form.useForm()
    // подписываемся на поля формы
    const dateFrom = Form.useWatch("dateFrom", form)
    const dayOrder = Form.useWatch("dayOrder", form)

    const [deliveryDaysLine, setDeliveryDaysLine] = useState<string>("")
    const [nearestDelivery, setNearestDelivery] = useState<string | null>(null)
    const [infoAboutDelivery, setInfoAboutDelivery] = useState<
        IInfoAboutDelivery[]
    >([])
    const [lockedBy, setLockedBy] = useState<"delivery" | "order" | null>(null)

    const stateCommon = useSelector((state: IRootState) => state.common)
    const [filterStores, setFilterStores] = useState(
        stateCommon.availableStores
    )
    const [selAllFilterStores, setSelAllFilterStores] = useState(true)

    const [formatsParamsValue, setFormatsParamsValue] = useState(
        stateCommon.availableFormats.map((param: IValue) => param.id)
    )
    const [citiesParamsValue, setCitiesParamsValue] = useState(
        stateCommon.availableCities.map((param: IValue) => param.id)
    )
    const [formChange, setFormChange] = useState(true)
    const currentUser = useSelector((state: IRootState) => state.user)
    const scheduleState = useSelector((state: IRootState) => state.schedule)
    const [inputList, setInputList] = useState(
        {} as {
            data: IDeliveryTimeList[]
            needValidate: boolean
        }
    )

    const { data: possibleOptions, isFetching: loadingPossibleOptions } =
        scheduleDeliveryApi.endpoints.getPossibleOptions.useQuery(
            currentUser.currentSupplier.id
            // { skip: !props.visible }
        )

    const [addScheduleApplicationPerformFetch, { isLoading: upsertLoad }] =
        scheduleDeliveryApi.endpoints.addApplication.useMutation()

    useEffect(() => {
        const dateValues = calculateDeliveryDays(dateFrom, dayOrder, weeksday)

        setDeliveryDaysLine(dateValues.join(", "))
        setNearestDelivery(dateValues[0]) // пишем ближайшую дату
    }, [dateFrom, dayOrder, form])

    useEffect(() => {
        setFormatsParamsValue(
            stateCommon.availableFormats.map((param: IValue) => param.id)
        )
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [stateCommon.availableFormats])

    useEffect(() => {
        if (!props.visible) {
            setDefaultParameters()
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [props.visible])

    useEffect(() => {
        if (inputList && inputList.needValidate && inputList.data.length > 0) {
            form.validateFields(
                inputList.data.map((i) => ["itemsOrderDays", i.name])
            )
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [inputList])

    useEffect(() => {
        if (props.needSetDefaultParams) {
            setDefaultParameters()
        } else {
            props.setNeedSetDefaultParams(false)
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [props.needSetDefaultParams])

    useEffect(() => {
        setCitiesParamsValue(
            stateCommon.availableCities.map((param: IValue) => param.id)
        )
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [stateCommon.availableCities])

    useEffect(() => {
        const tableContent: IAvailableStores[] =
            stateCommon.availableStores.filter(
                (element: IAvailableStores) =>
                    citiesParamsValue.includes(element.city.id) &&
                    formatsParamsValue.includes(element.format.id)
            )
        setFilterStores(tableContent)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [
        form,
        formatsParamsValue,
        citiesParamsValue,
        stateCommon.availableStores,
    ])

    useEffect(() => {
        const value = form.getFieldValue("stores")
        //при изменении фильтров по городам или формату - выбираются автоматически все магазины в этом списке
        const filterStoresId = filterStores.map((param: IValue) => param.id)
        let checkFilterStores
        if (!selAllFilterStores && value && value.length > 0) {
            checkFilterStores = value.filter((key: string) =>
                filterStoresId.includes(key)
            )
        } else {
            checkFilterStores = filterStoresId
        }
        form.setFieldsValue({
            stores: checkFilterStores,
        })
        setSelAllFilterStores(true)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [form, filterStores])

    useEffect(() => {
        dispatch(scheduleDeliveryActions.loadingUpsertApplication(true))
        const values = scheduleState.newModalValue
            ? scheduleState.newModalValue
            : scheduleState.initialModalValue
        if (values) {
            setSelAllFilterStores(false)
            form.setFieldsValue(values)
            if ("formats" in values) {
                setFormatsParamsValue(values.formats)
            }
            if ("cities" in values) {
                setCitiesParamsValue(values.cities)
            }
            if ("stores" in values) {
                form.setFieldsValue({
                    stores: values.stores,
                })
            }
            if (values.temporarySchedule) {
                if (values.dateFrom) {
                    form.setFieldsValue({
                        dateFrom: dayjs(
                            values.dateFrom,
                            DateFormat.toStringDDDot
                        ),
                    })
                }
                if (values.dateTo) {
                    form.setFieldsValue({
                        dateTo: dayjs(values.dateTo, DateFormat.toStringDDDot),
                    })
                }
            } else {
                form.setFieldsValue({
                    dateTo: null,
                    dateFrom: null,
                })
            }

            if (values.dayDelivery?.length > 0 && "deliveryDays" in values) {
                const itemsOrderDays = convertDeliveryDaysToFieldsValue(
                    values?.deliveryDays || []
                )
                const { dayOrder, infoAboutDelivery } = calcOrderFromDelivery(
                    values.dayDelivery,
                    itemsOrderDays
                )
                form.setFieldsValue({ itemsOrderDays })
                form.setFieldsValue({ dayOrder })
                form.validateFields(["dayOrder"])
                setInfoAboutDelivery(infoAboutDelivery)
                setLockedBy("delivery")
            }

            if ("deliveryDays" in values) {
                setInputList({
                    data: values.deliveryDays.map(
                        (p: IScheduleDeliveryDays, i: number) => ({
                            name: p.day,
                            number: i,
                            orderDays: p.orderDays,
                        })
                    ),
                    needValidate: true,
                })
            }
            if ("tempMode" in values) {
                changeTempModeForm(values.tempMode)
            }
            if ("producers" in values) {
                changeProducersForm(values.producers)
            }
            if ("waresGroups" in values) {
                changeWaresGroupsForm(values.waresGroups)
            }
        } else {
            setInputList({ data: [], needValidate: false })
        }
        dispatch(scheduleDeliveryActions.loadingUpsertApplication(false))
    }, [scheduleState.initialModalValue, scheduleState.newModalValue])

    const checkChangeOnForm = (
        oldValues: IScheduleInitialModalContent | null,
        values: any
    ) => {
        let bool = false
        const count = (arr: any[], val: any) =>
            arr.reduce((count, curr) => (curr === val ? 1 : 0) + count, 0)
        for (let key in oldValues) {
            if (key in NotCompareWithInitial || !(key in values)) {
                continue
            }
            let arraysHasSameElements
            //@ts-ignore
            const oldValue = oldValues[key]
            const newValue = values[key]
            if (Array.isArray(oldValue)) {
                arraysHasSameElements =
                    oldValue.length === newValue.length &&
                    oldValue
                        .reduce(
                            (checks: any[], val: any) =>
                                checks.concat(
                                    count(oldValue, val) ===
                                        count(newValue, val)
                                ),
                            []
                        )
                        .every((check: any) => check)
            } else if (
                Object.prototype.toString.call(oldValue) === "[object Object]"
            ) {
                arraysHasSameElements = _.isEqual(oldValue, newValue)
            } else {
                arraysHasSameElements = oldValue === newValue
            }
            if (!arraysHasSameElements) {
                bool = true
                break
            }
        }
        return bool
    }

    const getApplicationDataAddApi = useCallback(
        (values: any, needSend: boolean) => {
            const data: IScheduleApplicationDataAddApi = {
                storeList: "",
                waresGroups: "",
                producers: "",
                tempMode: "",
                periodicity: 0,
                weekendsOrder: "",
                timeOrder: "",
                sending: "",
                comment: "",
                dateFrom: "",
                dateTo: "",
                deliveryDays: [],
                productOrderDays: [],
                deliveryDaysLine: deliveryDaysLine,
                nearestDelivery: nearestDelivery,
            }
            const newDataObj: IScheduleApplicationDataAddApi = { ...data }
            const oldDataObj: IScheduleApplicationDataAddApi = { ...data }
            newDataObj.storeList = values.stores.join(",")
            newDataObj.waresGroups = values.waresGroups
                ? values.waresGroups.join(",")
                : ""
            newDataObj.producers = values.producers
                ? values.producers.join(",")
                : ""
            newDataObj.tempMode = values.tempMode
                ? values.tempMode.join(",")
                : ""
            newDataObj.periodicity = values.periodicity
            newDataObj.weekendsOrder = values.weekendsOrder
                ? values.weekendsOrder.join(",")
                : ""
            newDataObj.timeOrder = values.timeOrder.format("HH:mm")
            newDataObj.sending = values.sending
            newDataObj.comment = values.comment ? values.comment : ""
            newDataObj.dateFrom = values.dateFrom.format(DateFormat.toStringYYY)
            newDataObj.dateTo = values.temporarySchedule
                ? values.dateTo.format(DateFormat.toStringYYY)
                : ""

            const deliveryDays: IScheduleDeliveryDays[] = infoAboutDelivery.map(
                (item) => ({
                    day: item.delivery,
                    orderDays: item.time,
                })
            )
            const productOrderDays: IScheduleDeliveryDays[] =
                infoAboutDelivery.map((item) => ({
                    day: item.order,
                    orderDays: item.time,
                }))
            newDataObj.deliveryDays = deliveryDays
            newDataObj.productOrderDays = productOrderDays

            if (scheduleState.initialModalValue) {
                oldDataObj.storeList =
                    scheduleState.initialModalValue.stores.join(",")
                oldDataObj.waresGroups = scheduleState.initialModalValue
                    .waresGroups
                    ? scheduleState.initialModalValue.waresGroups.join(",")
                    : ""
                oldDataObj.producers = scheduleState.initialModalValue.producers
                    ? scheduleState.initialModalValue.producers.join(",")
                    : ""
                oldDataObj.tempMode = scheduleState.initialModalValue.tempMode
                    ? scheduleState.initialModalValue.tempMode.join(",")
                    : ""
                oldDataObj.periodicity =
                    scheduleState.initialModalValue.periodicity
                oldDataObj.weekendsOrder = scheduleState.initialModalValue
                    .weekendsOrder
                    ? scheduleState.initialModalValue.weekendsOrder.join(",")
                    : ""
                oldDataObj.timeOrder = scheduleState.initialModalValue.timeOrder
                    ? scheduleState.initialModalValue.timeOrder.format("HH:mm")
                    : ""
                oldDataObj.sending = scheduleState.initialModalValue.sending
                    ? scheduleState.initialModalValue.sending
                    : ""
                oldDataObj.deliveryDays = scheduleState.initialModalValue
                    .deliveryDays
                    ? scheduleState.initialModalValue.deliveryDays
                    : []
                oldDataObj.productOrderDays = scheduleState.initialModalValue
                    .productOrderDays
                    ? scheduleState.initialModalValue.productOrderDays
                    : []
                oldDataObj.dateFrom = scheduleState.initialModalValue.dateFrom
                    ? dayjs(scheduleState.initialModalValue.dateFrom).format(
                          DateFormat.toStringYYY
                      )
                    : ""
                oldDataObj.dateTo = scheduleState.initialModalValue.dateTo
                    ? dayjs(scheduleState.initialModalValue.dateTo).format(
                          DateFormat.toStringYYY
                      )
                    : ""
            }

            const requestData: IApplicationAddRequest = {
                oldData: scheduleState.initialModalValue
                    ? { ...oldDataObj }
                    : null,
                newData: { ...newDataObj },
                supplierCode: currentUser.currentSupplier.id,
                sdApplicationId: props.sdApplicationId
                    ? props.sdApplicationId
                    : "",
                userUuid: currentUser.uuid,
                isTemporarySchedule: values.temporarySchedule,
                needSend: needSend,
            }
            return requestData
        },
        [
            currentUser.uuid,
            currentUser.currentSupplier.id,
            props.sdApplicationId,
            scheduleState.initialModalValue,
            deliveryDaysLine,
            nearestDelivery,
        ]
    )

    const setDefaultParameters = useCallback(() => {
        form.resetFields()
        const arrCities = stateCommon.availableCities.map(
            (param: IValue) => param.id
        )
        const arrFormats = stateCommon.availableFormats.map(
            (param: IValue) => param.id
        )
        setCitiesParamsValue(arrCities)
        setFormatsParamsValue(arrFormats)
        form.setFieldsValue({
            formats: arrFormats,
            cities: arrCities,
            stores: stateCommon.availableStores.map(
                (param: IValue) => param.id
            ),
        })
        setInputList({ data: [], needValidate: false })
        dispatch(
            commonActions.loadAvailableProducers(
                stateCommon.availableProducers.map(
                    (i: IValue) =>
                        ({
                            id: i.id,
                            value: i.value,
                            disabled: false,
                        }) as IOptions
                )
            )
        )
        dispatch(
            commonActions.loadAvailableTempModes(
                stateCommon.availableTempModes.map(
                    (i: IValue) =>
                        ({
                            id: i.id,
                            value: i.value,
                            disabled: false,
                        }) as IOptions
                )
            )
        )
        dispatch(
            commonActions.loadAvailableWaresGroups(
                stateCommon.availableWaresGroups.map(
                    (i: IValue) =>
                        ({
                            id: i.id,
                            value: i.value,
                            disabled: false,
                        }) as IOptions
                )
            )
        )
    }, [
        dispatch,
        form,
        stateCommon.availableCities,
        stateCommon.availableFormats,
        stateCommon.availableProducers,
        stateCommon.availableStores,
        stateCommon.availableTempModes,
        stateCommon.availableWaresGroups,
    ])

    const applyParameters = useCallback(
        (needSend: boolean) => {
            try {
                form.validateFields()
                    .then(async (values) => {
                        if (
                            scheduleState.initialModalValue ||
                            scheduleState.newModalValue
                        ) {
                            const bool = checkChangeOnForm(
                                scheduleState.newModalValue
                                    ? scheduleState.newModalValue
                                    : scheduleState.initialModalValue,
                                values
                            )
                            if (!bool) {
                                throw new Error("Нет данных для изменения!'")
                            }
                        }
                        const requestData: IApplicationAddRequest =
                            getApplicationDataAddApi(values, needSend)

                        const response =
                            await addScheduleApplicationPerformFetch(
                                requestData
                            ).unwrap()

                        // if (needSend) {
                        //   props.sendSheduleApplication(response.data.id);
                        // }
                        props.setVisible(false)
                        setDefaultParameters()
                        //инициируем обновление записи в таблице заявок
                        // props.setSdApplicationIdUpdateTbl(checkResult.data.id);
                        dispatch(
                            scheduleDeliveryActions.setSdApplicationIdUpdateTbl(
                                response.data.id
                            )
                        )
                    })
                    .catch((error) => {
                        if ("errorFields" in error) {
                            const message =
                                error?.errorFields?.length > 1
                                    ? "Заполните поля"
                                    : error?.errorFields?.[0]?.errors?.[0] || ""

                            openNotification("error", "Ошибка", message)
                        }
                    })
            } finally {
            }
        },
        [
            addScheduleApplicationPerformFetch,
            dispatch,
            form,
            getApplicationDataAddApi,
            props,
            scheduleState.initialModalValue,
            scheduleState.newModalValue,
            setDefaultParameters,
        ]
    )

    const handleInputChange = useCallback(
        (e: ChangeEvent<HTMLInputElement>, index: number) => {
            const { value } = e.target
            const list = [...inputList.data]
            list[index].orderDays = Number(value)
            setInputList({ data: list, needValidate: false })
        },
        [inputList]
    )

    const handleRemoveClick = useCallback(
        (name: string, lockedBy: string) => {
            const list = [...inputList.data]
            const filteredDays = list.filter(
                (l: { name: string; number: number; orderDays: number }) =>
                    l.name !== name
            )
            form.setFieldValue(["itemsOrderDays", name], undefined)
            const itemsOrderDays =
                convertDeliveryTimeToFieldsValue(filteredDays)
            form.setFieldsValue({ itemsOrderDays })

            if (lockedBy === "delivery") {
                const { dayOrder, infoAboutDelivery } = calcOrderFromDelivery(
                    form.getFieldValue("dayDelivery"),
                    itemsOrderDays
                )
                form.validateFields(["dayOrder"])
                form.setFieldsValue({ dayOrder })
                setInfoAboutDelivery(infoAboutDelivery)
            }

            if (lockedBy === "order") {
                const { dayDelivery, infoAboutDelivery } =
                    calcDeliveryFromOrder(
                        form.getFieldValue("dayOrder"),
                        itemsOrderDays
                    )
                form.setFieldsValue({ dayDelivery })
                setInfoAboutDelivery(infoAboutDelivery)
            }

            setInputList({ data: filteredDays, needValidate: true })
        },
        [inputList]
    )

    const handleAddClick = useCallback(
        (name: string, number: number, lockedBy: string) => {
            const newList = [
                ...inputList.data,
                { name, number, orderDays: 1 },
            ].sort((a, b) => a.number - b.number)

            const itemsOrderDays = convertDeliveryTimeToFieldsValue(newList)
            form.setFieldsValue({ itemsOrderDays })

            if (lockedBy === "delivery") {
                const { dayOrder, infoAboutDelivery } = calcOrderFromDelivery(
                    form.getFieldValue("dayDelivery"),
                    itemsOrderDays
                )
                form.setFieldsValue({ dayOrder })
                form.validateFields(["dayOrder"])
                setInfoAboutDelivery(infoAboutDelivery)
            }

            if (lockedBy === "order") {
                const { dayDelivery, infoAboutDelivery } =
                    calcDeliveryFromOrder(
                        form.getFieldValue("dayOrder"),
                        itemsOrderDays
                    )
                form.setFieldsValue({ dayDelivery })
                setInfoAboutDelivery(infoAboutDelivery)
            }

            setInputList({ data: newList, needValidate: true })
        },
        [inputList]
    )

    const handleAddFullClick = useCallback(
        (lockedBy: string, weeksDay: string[]) => {
            const weeksday = arrWeeksDay()
            const allDays = weeksday.map((param) => ({
                name: param.name,
                number: param.number,
                orderDays: 1,
            }))

            const itemsOrderDays = convertDeliveryTimeToFieldsValue(allDays)
            form.setFieldsValue({ itemsOrderDays })

            if (lockedBy === "delivery") {
                const { dayOrder, infoAboutDelivery } = calcOrderFromDelivery(
                    weeksDay,
                    itemsOrderDays
                )
                form.setFieldsValue({ dayOrder })
                form.validateFields(["dayOrder"])
                setInfoAboutDelivery(infoAboutDelivery)
            }

            if (lockedBy === "order") {
                const { dayDelivery, infoAboutDelivery } =
                    calcDeliveryFromOrder(weeksDay, itemsOrderDays)
                form.setFieldsValue({ dayDelivery })
                setInfoAboutDelivery(infoAboutDelivery)
            }

            setInputList({ data: allDays, needValidate: false })
        },
        []
    )

    const changePossibleOptionsForm = useCallback(
        (
            stateCurrent: IOptions[],
            value: string[],
            optionNameCurrent: string,
            fieldNameCurrent: string,
            objectUpdate: {
                optionName: string
                state: IOptions[]
                fieldName: string
                funcAfter: (newState: IOptions[]) => void
            }[]
        ) => {
            let valueString: string[] = []
            if (loadingPossibleOptions) {
                openNotification(
                    "error",
                    "Ошибка",
                    "Не загружено соответствие Товарная группа - Производитель - Температурный режим. Попробуйте ещё раз"
                )
            }
            if (value.includes("all")) {
                valueString = stateCurrent
                    .filter((param: IOptions) => !param.disabled)
                    .map((param: IOptions) => param.id)
                form.setFieldsValue({
                    [fieldNameCurrent]: valueString,
                })
            } else if (value.length === 0) {
                valueString = stateCurrent.map((param: IOptions) => param.id)
            } else {
                valueString = value
            }
            objectUpdate.forEach(
                (object: {
                    optionName: string
                    state: IOptions[]
                    fieldName: string
                    funcAfter: (newState: IOptions[]) => void
                }) => {
                    const enabled: string[] = []
                    possibleOptions?.data.forEach((i: IPossibleOptions) => {
                        //@ts-ignore
                        if (valueString.includes(i[optionNameCurrent])) {
                            //@ts-ignore
                            enabled.push(i[object.optionName])
                        }
                    })
                    const newState = object.state.map(
                        (param: IOptions) =>
                            ({
                                id: param.id,
                                value: param.value,
                                disabled: !enabled.includes(param.id),
                            }) as IOptions
                    )
                    const valuesObject = form.getFieldValue(object.fieldName)
                    const newValuesObject = valuesObject
                        ? valuesObject.filter((i: string) =>
                              enabled.includes(i)
                          )
                        : []
                    form.setFieldsValue({
                        [object.fieldName]: newValuesObject,
                    })
                    object.funcAfter(newState)
                }
            )
        },
        [form, loadingPossibleOptions, possibleOptions?.data]
    )

    const changeProducersForm = useCallback(
        (value: string[]) => {
            const objectUpdate = [
                {
                    optionName: "waresGroupId",
                    state: stateCommon.availableWaresGroups,
                    fieldName: "waresGroups",
                    funcAfter: (newState: IOptions[]) =>
                        dispatch(
                            commonActions.loadAvailableWaresGroups(newState)
                        ),
                },
                {
                    optionName: "tempModeId",
                    state: stateCommon.availableTempModes,
                    fieldName: "tempModes",
                    funcAfter: (newState: IOptions[]) =>
                        dispatch(
                            commonActions.loadAvailableTempModes(newState)
                        ),
                },
            ]

            changePossibleOptionsForm(
                stateCommon.availableProducers,
                value,
                "producerId",
                "producers",
                objectUpdate
            )
        },
        [
            changePossibleOptionsForm,
            dispatch,
            stateCommon.availableProducers,
            stateCommon.availableWaresGroups,
            stateCommon.availableTempModes,
        ]
    )

    const changeWaresGroupsForm = useCallback(
        (value: string[]) => {
            const objectUpdate = [
                {
                    optionName: "producerId",
                    state: stateCommon.availableProducers,
                    fieldName: "producers",
                    funcAfter: (newState: IOptions[]) =>
                        dispatch(
                            commonActions.loadAvailableProducers(newState)
                        ),
                },
                {
                    optionName: "tempModeId",
                    state: stateCommon.availableTempModes,
                    fieldName: "tempModes",
                    funcAfter: (newState: IOptions[]) =>
                        dispatch(
                            commonActions.loadAvailableTempModes(newState)
                        ),
                },
            ]

            changePossibleOptionsForm(
                stateCommon.availableWaresGroups,
                value,
                "waresGroupId",
                "waresGroups",
                objectUpdate
            )
        },
        [
            changePossibleOptionsForm,
            dispatch,
            stateCommon.availableProducers,
            stateCommon.availableWaresGroups,
            stateCommon.availableTempModes,
        ]
    )

    const changeTempModeForm = useCallback(
        (value: string[]) => {
            const objectUpdate = [
                {
                    optionName: "waresGroupId",
                    state: stateCommon.availableWaresGroups,
                    fieldName: "waresGroups",
                    funcAfter: (newState: IOptions[]) =>
                        dispatch(
                            commonActions.loadAvailableWaresGroups(newState)
                        ),
                },
                {
                    optionName: "producerId",
                    state: stateCommon.availableProducers,
                    fieldName: "producers",
                    funcAfter: (newState: IOptions[]) =>
                        dispatch(
                            commonActions.loadAvailableProducers(newState)
                        ),
                },
            ]

            changePossibleOptionsForm(
                stateCommon.availableTempModes,
                value,
                "tempModeId",
                "tempMode",
                objectUpdate
            )
        },
        [
            changePossibleOptionsForm,
            dispatch,
            stateCommon.availableProducers,
            stateCommon.availableWaresGroups,
            stateCommon.availableTempModes,
        ]
    )

    const previewClick = useCallback(() => {
        form.validateFields()
            .then((values) => {
                const requestData: IApplicationAddRequest =
                    getApplicationDataAddApi(values, false)
                props.previewClick(requestData)
            })
            .catch(() => {})
    }, [form, getApplicationDataAddApi, props])

    return (
        <ModalChangeApplicationForm
            form={form}
            visible={props.visible}
            setVisible={props.setVisible}
            stateCommon={stateCommon}
            applyParameters={applyParameters}
            formatsParamsValue={formatsParamsValue}
            setFormatsParamsValue={setFormatsParamsValue}
            citiesParamsValue={citiesParamsValue}
            setCitiesParamsValue={setCitiesParamsValue}
            filterStores={filterStores}
            upsertLoad={
                upsertLoad ||
                scheduleState.loadingUpsertApplication ||
                loadingPossibleOptions
            }
            formChange={formChange}
            setFormChange={setFormChange}
            title={props.title}
            inputList={inputList}
            handleAddFullClick={handleAddFullClick}
            handleAddClick={handleAddClick}
            handleRemoveClick={handleRemoveClick}
            handleInputChange={handleInputChange}
            modalEdit={props.modalEdit}
            changeWaresGroupsForm={changeWaresGroupsForm}
            changeProducersForm={changeProducersForm}
            changeTempModeForm={changeTempModeForm}
            previewClick={previewClick}
            user={currentUser}
            deliveryDaysLine={deliveryDaysLine}
            nearestDelivery={nearestDelivery}
            setInfoAboutDelivery={setInfoAboutDelivery}
            lockedBy={lockedBy}
            setLockedBy={setLockedBy}
        />
    )
}
