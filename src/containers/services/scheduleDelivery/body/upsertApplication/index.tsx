import { useEffect, useState } from 'react'
import { Form } from 'antd'
import {
    IAvailableStores,
    IModalChangeApplicationContainerProps,
    NotCompareWithInitial,
    IScheduleApplicationAddApi,
    IScheduleApplicationDataAddApi,
    IScheduleInitialModalContent,
    IScheduleDeliveryDays,
} from 'types'
import { ModalChangeApplicationForm } from 'components/services/scheduleDelivery/body/upsertApplication'
import { checkFetchResponse, openNotification } from 'modules/common'
import {
    SCHEDULE_AVAILABLE_SENDING,
    SCHEDULE_APPLICATION_ADD,
} from 'modules/endpoints'
import { useFetch } from 'hooks'
import { useSelector } from 'react-redux'
import { IRootState } from 'redux/reducers/state'
import { arrWeeksDay } from 'modules/weeksday'
import _ from 'lodash'

export const ModalChangeApplicationContainer: React.FC<
    IModalChangeApplicationContainerProps
> = (props) => {
    const [form] = Form.useForm()

    const stateCommon = useSelector((state: IRootState) => state.common)
    const [filterStores, setFilterStores] = useState(
        stateCommon.availableStores
    )
    const [selAllFilterStores, setSelAllFilterStores] = useState(true)

    const [formatsParamsValue, setFormatsParamsValue] = useState(
        stateCommon.availableFormats.map((param) => param.id)
    )
    const [citiesParamsValue, setCitiesParamsValue] = useState(
        stateCommon.availableCities.map((param) => param.id)
    )
    const [upsertLoad, setUpsertLoad] = useState(false)
    const [sending, setSending] = useState([])
    const [formChange, setFormChange] = useState(true)
    const [sendApplication, setSendApplication] = useState(false)
    const currentUser = useSelector((state: IRootState) => state.user)
    const scheduleState = useSelector((state: IRootState) => state.schedule)

    const {
        response: scheduleAvailableSendingResponse,
        performFetch: scheduleAvailableSendingPerformFetch,
    } = useFetch(SCHEDULE_AVAILABLE_SENDING)

    useEffect(() => {
        scheduleAvailableSendingPerformFetch({
            parameters: { supplierCode: props.currentSupplier.id },
        })
    }, [scheduleAvailableSendingPerformFetch, props.currentSupplier])

    useEffect(() => {
        const checkResult = checkFetchResponse(scheduleAvailableSendingResponse)
        if (checkResult.loading) return
        if (checkResult.error) {
            openNotification('error', 'Ошибка', checkResult.message)
            return
        }
        if (checkResult.data === undefined) return
        setSending(checkResult.data)
    }, [scheduleAvailableSendingResponse])

    useEffect(() => {
        setFormatsParamsValue(
            stateCommon.availableFormats.map((param) => param.id)
        )
    }, [stateCommon.availableFormats])

    useEffect(() => {
        if (props.needSetDefaultParams) {
            setDefaultParameters()
        } else {
            props.setNeedSetDefaultParams(false)
        }
    }, [props.needSetDefaultParams])

    useEffect(() => {
        setCitiesParamsValue(
            stateCommon.availableCities.map((param) => param.id)
        )
    }, [stateCommon.availableCities])

    useEffect(() => {
        const tableContent: IAvailableStores[] =
            stateCommon.availableStores.filter((element: IAvailableStores) => {
                if (
                    citiesParamsValue.includes(element.city.id) &&
                    formatsParamsValue.includes(element.format.id)
                ) {
                    return element
                }
            })
        setFilterStores(tableContent)
    }, [
        form,
        formatsParamsValue,
        citiesParamsValue,
        stateCommon.availableStores,
    ])

    useEffect(() => {
        const value = form.getFieldValue('stores')
        //при изменении фильтров по городам или формату - выбираются автоматически все магазины в этом списке
        const filterStoresId = filterStores.map((param) => param.id)
        let checkFilterStores
        if (!selAllFilterStores && value && value.length > 0) {
            checkFilterStores = value.filter((key: string) => {
                if (filterStoresId.includes(key)) {
                    return key
                }
            })
        } else {
            checkFilterStores = filterStoresId
        }
        form.setFieldsValue({
            stores: checkFilterStores,
        })
        setSelAllFilterStores(true)
    }, [form, filterStores])

    const {
        response: addScheduleApplicationResponse,
        performFetch: addScheduleApplicationPerformFetch,
    } = useFetch(SCHEDULE_APPLICATION_ADD)

    useEffect(() => {
        const checkResult = checkFetchResponse(addScheduleApplicationResponse)
        if (checkResult.loading) return
        if (checkResult.error) {
            setUpsertLoad(false)
            openNotification(
                'error',
                'Ошибка при сохранении заявки на изменение графика',
                checkResult.message
            )
            return
        }
        if (checkResult.data === undefined) return
        if (sendApplication) {
            props.sendSheduleApplication(checkResult.data.id)
        }
        props.setVisible(false)
        setUpsertLoad(false)
        setDefaultParameters()
        //инициируем обновление записи в таблице заявок
        props.setSdApplicationIdUpdateTbl(checkResult.data.id)
    }, [addScheduleApplicationResponse])

    useEffect(() => {
        const values = scheduleState.newModalValue
            ? scheduleState.newModalValue
            : scheduleState.initialModalValue
        if (values) {
            setSelAllFilterStores(false)
            form.setFieldsValue(values)
            if ('formats' in values) {
                setFormatsParamsValue(values.formats)
            }
            if ('cities' in values) {
                setCitiesParamsValue(values.cities)
            }
            if ('stores' in values) {
                form.setFieldsValue({
                    stores: values.stores,
                })
            }
            if ('deliveryDays' in values) {
                const t = values.deliveryDays.map(
                    (p: IScheduleDeliveryDays, i) => ({
                        name: p.day,
                        number: i,
                        orderDays: p.orderDays,
                    })
                )
                //@ts-ignore
                setInputList(t)
            }
        } else {
            setInputList([])
        }
    }, [form, scheduleState.initialModalValue, scheduleState.newModalValue])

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
                Object.prototype.toString.call(oldValue) === '[object Object]'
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

    const applyParameters = async (needSend: boolean) => {
        try {
            setUpsertLoad(true)
            setSendApplication(needSend)
            const values = await form.validateFields()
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

            const data: IScheduleApplicationDataAddApi = {
                storeList: '',
                waresGroups: '',
                producers: '',
                tempMode: '',
                periodicity: 0,
                weekendsOrder: '',
                timeOrder: '',
                sending: '',
                comment: '',
                dateFrom: '',
                deliveryDays: [],
            }
            const newDataObj: IScheduleApplicationDataAddApi = { ...data }
            const oldDataObj: IScheduleApplicationDataAddApi = { ...data }
            if (!props.commonModalMode) {
                newDataObj.storeList = values.stores.join(',')
                newDataObj.waresGroups = values.waresGroups
                    ? values.waresGroups.join(',')
                    : ''
                newDataObj.producers = values.producers
                    ? values.producers.join(',')
                    : ''
                newDataObj.tempMode = values.tempMode
                    ? values.tempMode.join(',')
                    : ''
            }
            newDataObj.periodicity = values.periodicity
            newDataObj.weekendsOrder = values.weekendsOrder.join(',')
            newDataObj.timeOrder = values.timeOrder.format('HH:mm')
            newDataObj.sending = values.sending
            newDataObj.comment = values.comment ? values.comment : ''
            newDataObj.dateFrom = values.dateFrom.format('YYYY-MM-DD')
            const deliveryDays: IScheduleDeliveryDays[] = []
            values.dayDelivery.map((i: string) =>
                deliveryDays.push({
                    day: i,
                    orderDays: values.itemsOrderDays[i],
                } as IScheduleDeliveryDays)
            )
            newDataObj.deliveryDays = deliveryDays

            if (scheduleState.initialModalValue) {
                oldDataObj.storeList =
                    scheduleState.initialModalValue.stores.join(',')
                oldDataObj.waresGroups = scheduleState.initialModalValue
                    .waresGroups
                    ? scheduleState.initialModalValue.waresGroups.join(',')
                    : ''
                oldDataObj.producers = scheduleState.initialModalValue.producers
                    ? scheduleState.initialModalValue.producers.join(',')
                    : ''
                oldDataObj.tempMode = scheduleState.initialModalValue.tempMode
                    ? scheduleState.initialModalValue.tempMode.join(',')
                    : ''
                oldDataObj.periodicity =
                    scheduleState.initialModalValue.periodicity
                oldDataObj.weekendsOrder = scheduleState.initialModalValue
                    .weekendsOrder
                    ? scheduleState.initialModalValue.weekendsOrder.join(',')
                    : ''
                oldDataObj.timeOrder = scheduleState.initialModalValue.timeOrder
                    ? scheduleState.initialModalValue.timeOrder.format('HH:mm')
                    : ''
                oldDataObj.sending = scheduleState.initialModalValue.sending
                    ? scheduleState.initialModalValue.sending
                    : ''
                oldDataObj.deliveryDays = scheduleState.initialModalValue
                    .deliveryDays
                    ? scheduleState.initialModalValue.deliveryDays
                    : []
            }

            const requestData: IScheduleApplicationAddApi = {
                oldData: scheduleState.initialModalValue
                    ? { ...oldDataObj }
                    : null,
                newData: { ...newDataObj },
                supplierCode: props.currentSupplier.id,
                sdApplicationId: props.sdApplicationId
                    ? props.sdApplicationId
                    : '',
                userUuid: currentUser.uuid,
                isCommon: props.commonModalMode,
            }

            addScheduleApplicationPerformFetch({
                data: {
                    app: requestData,
                },
            })
        } catch (error: any) {
            setUpsertLoad(false)
            if (error && 'message' in error)
                openNotification(
                    'error',
                    'Ошибка при сохранении заявки',
                    error.message
                )
        }
    }

    const setDefaultParameters = () => {
        form.resetFields()
        const arrCities = stateCommon.availableCities.map((param) => param.id)
        const arrFormats = stateCommon.availableFormats.map((param) => param.id)
        setCitiesParamsValue(arrCities)
        setFormatsParamsValue(arrFormats)
        form.setFieldsValue({
            formats: arrFormats,
            cities: arrCities,
            stores: stateCommon.availableStores.map((param) => param.id),
        })
        setInputList([])
    }
    const [inputList, setInputList] = useState([])

    const handleInputChange = (e: any, index: number) => {
        const { value } = e.target
        const list = [...inputList]
        //@ts-ignore
        list[index].orderDays = value
        setInputList(list)
    }

    const handleRemoveClick = (name: string) => {
        const list = [...inputList]
        setInputList(
            list.filter(
                (l: { name: string; number: number; orderDays: number }) =>
                    l.name !== name
            )
        )
    }

    const handleAddClick = (name: string, number: string) => {
        const newList = [
            ...inputList,
            { name: name, number: number, orderDays: 1 },
        ].sort((a, b) => {
            return a.number > b.number ? 1 : -1
        })
        //@ts-ignore
        setInputList(newList)
    }

    const handleAddFullClick = () => {
        const weeksday = arrWeeksDay()
        const fr = weeksday.map((param) => ({
            name: param.name,
            number: param.number,
            orderDays: 1,
        }))
        //@ts-ignore
        setInputList(fr)
    }

    return (
        <ModalChangeApplicationForm
            form={form}
            visible={props.visible}
            setVisible={props.setVisible}
            stateSchedule={props.stateSchedule}
            stateCommon={stateCommon}
            applyParameters={applyParameters}
            setDefaultParameters={setDefaultParameters}
            formatsParamsValue={formatsParamsValue}
            setFormatsParamsValue={setFormatsParamsValue}
            citiesParamsValue={citiesParamsValue}
            setCitiesParamsValue={setCitiesParamsValue}
            filterStores={filterStores}
            commanModalMode={props.commonModalMode}
            upsertLoad={upsertLoad}
            sending={sending}
            formChange={formChange}
            setFormChange={setFormChange}
            title={props.title}
            inputList={inputList}
            handleAddFullClick={handleAddFullClick}
            handleAddClick={handleAddClick}
            handleRemoveClick={handleRemoveClick}
            handleInputChange={handleInputChange}
        />
    )
}
