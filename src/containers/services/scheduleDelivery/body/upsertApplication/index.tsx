import { useCallback, useEffect, useState } from 'react'
import { Form } from 'antd'
import {
    IAvailableStores,
    IModalChangeApplicationContainerProps,
    NotCompareWithInitial,
    IScheduleApplicationAddApi,
    IScheduleApplicationDataAddApi,
    IScheduleInitialModalContent,
    IScheduleDeliveryDays,
    IValue,
    IOptions,
    IPossibleOptions,
} from 'types'
import { ModalChangeApplicationForm } from 'components/services/scheduleDelivery/body/upsertApplication'
import { checkFetchResponse, openNotification } from 'modules/common'
import {
    SCHEDULE_APPLICATION_ADD,
} from 'modules/endpoints'
import { useFetch } from 'hooks'
import { useDispatch, useSelector } from 'react-redux'
import { IRootState } from 'redux/reducers/state'
import { arrWeeksDay } from 'modules/weeksday'
import _ from 'lodash'
import { commonActions, scheduleDeliveryActions } from 'redux/actions'

export const ModalChangeApplicationContainer: React.FC<
    IModalChangeApplicationContainerProps
> = (props) => {
    const dispatch = useDispatch()
    const [form] = Form.useForm()

    const stateCommon = useSelector((state: IRootState) => state.common)
    const [filterStores, setFilterStores] = useState(
        stateCommon.availableStores
    )
    const [selAllFilterStores, setSelAllFilterStores] = useState(true)

    const [formatsParamsValue, setFormatsParamsValue] = useState(
        stateCommon.availableFormats.map((param:IValue) => param.id)
    )
    const [citiesParamsValue, setCitiesParamsValue] = useState(
        stateCommon.availableCities.map((param:IValue) => param.id)
    )
    const [upsertLoad, setUpsertLoad] = useState(false)
    const [formChange, setFormChange] = useState(true)
    const [sendApplication, setSendApplication] = useState(false)
    const currentUser = useSelector((state: IRootState) => state.user)
    const scheduleState = useSelector((state: IRootState) => state.schedule)


    useEffect(() => {
        setFormatsParamsValue(
            stateCommon.availableFormats.map((param:IValue) => param.id)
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
            stateCommon.availableCities.map((param:IValue) => param.id)
        )
    }, [stateCommon.availableCities])

    useEffect(() => {
        const tableContent: IAvailableStores[] =
            stateCommon.availableStores.filter((element: IAvailableStores) => citiesParamsValue.includes(element.city.id) &&
            formatsParamsValue.includes(element.format.id))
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
        const filterStoresId = filterStores.map((param:IValue) => param.id)
        let checkFilterStores
        if (!selAllFilterStores && value && value.length > 0) {
            checkFilterStores = value.filter((key: string) => filterStoresId.includes(key))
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
                    (p: IScheduleDeliveryDays, i: number) => ({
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

    const setDefaultParameters = useCallback(() => {
        form.resetFields()
        const arrCities = stateCommon.availableCities.map((param: IValue) => param.id)
        const arrFormats = stateCommon.availableFormats.map((param: IValue) => param.id)
        setCitiesParamsValue(arrCities)
        setFormatsParamsValue(arrFormats)
        form.setFieldsValue({
            formats: arrFormats,
            cities: arrCities,
            stores: stateCommon.availableStores.map((param: IValue) => param.id),
        })
        setInputList([])
    },[form, stateCommon.availableCities, stateCommon.availableFormats, stateCommon.availableStores]
    )
    const [inputList, setInputList] = useState([])

    const handleInputChange = useCallback((e: any, index: number) => {
        const { value } = e.target
        const list = [...inputList]
        //@ts-ignore
        list[index].orderDays = value
        setInputList(list)
    },[inputList])

    const handleRemoveClick = useCallback((name: string) => {
        const list = [...inputList]
        setInputList(
            list.filter(
                (l: { name: string; number: number; orderDays: number }) =>
                    l.name !== name
            )
        )
    },[inputList])

    const handleAddClick = useCallback((name: string, number: string) => {
        const newList = [
            ...inputList,
            { name: name, number: number, orderDays: 1 },
        ].sort((a, b) => {
            return a.number > b.number ? 1 : -1
        })
        //@ts-ignore
        setInputList(newList)
    },[inputList])

    const handleAddFullClick = useCallback(() => {
        const weeksday = arrWeeksDay()
        const fr = weeksday.map((param) => ({
            name: param.name,
            number: param.number,
            orderDays: 1,
        }))
        //@ts-ignore
        setInputList(fr)
    },[])

    const changePossibleOptionsForm = useCallback((stateCurrent: IOptions[], value: string[],  optionNameCurrent: string, fieldNameCurrent: string,
         objectUpdate: 
         {
             optionName: string,
             state: IOptions[],
             fieldName: string,
             funcAfter: (newState: IOptions[])=>void
         }[]
         ) => {

        let valueString: string[] = []
        if (value.includes('all')) {      
            valueString = stateCurrent.filter((param: IOptions) => !param.disabled).map((param: IOptions) => param.id)   
            form.setFieldsValue({
                [fieldNameCurrent]: valueString
            })
        }
        else if (value.length === 0){
            valueString = stateCurrent.map((param: IOptions) => param.id)   
        }
        else{
            valueString = value
        }
        objectUpdate.forEach((object:{
            optionName: string,
            state: IOptions[],
            fieldName: string,
            funcAfter: (newState: IOptions[])=>void
        }) => {
        
            const enabled: string[] = []
            scheduleState.possibleOptions.forEach((i:IPossibleOptions) => {
                //@ts-ignore
                if(valueString.includes(i[optionNameCurrent])){
                    //@ts-ignore
                    enabled.push(i[object.optionName])
                }
            })
            const newState = object.state.map((param: IOptions) => ({id: param.id, value: param.value, disabled: !enabled.includes(param.id)} as IOptions))
            const valuesObject = form.getFieldValue(object.fieldName)
            const newValuesObject = valuesObject ? valuesObject.filter((i:string) => enabled.includes(i)) : []
            form.setFieldsValue({
                [object.fieldName]: newValuesObject,
            })
            object.funcAfter(newState)

        })
    },[form, scheduleState.possibleOptions])

    const changeProducersForm = useCallback((value: string[]) => {        
        const objectUpdate = [
            {
                optionName: 'waresGroupId',
                state: stateCommon.availableWaresGroups,
                fieldName: 'waresGroups',
                funcAfter: (newState: IOptions[])=>dispatch(commonActions.loadAvailableWaresGroups(newState))
            }
        ]

        changePossibleOptionsForm(stateCommon.availableProducers, value, 'producerId', 'producers', objectUpdate)
    },[changePossibleOptionsForm, dispatch, stateCommon.availableProducers, stateCommon.availableWaresGroups])

    const changeWaresGroupsForm = useCallback((value: string[]) => {        
        const objectUpdate = [
            {
                optionName: 'producerId',
                state: stateCommon.availableProducers,
                fieldName: 'producers',
                funcAfter: (newState: IOptions[])=>dispatch(commonActions.loadAvailableProducers(newState))
            },
            // {
            //     optionName: 'tempModeId',
            //     state: stateCommon.availableTempModes,
            //     fieldName: 'tempModes',
            //     funcAfter: (newState: IOptions[])=>dispatch(commonActions.loadAvailableTempModes(newState))
            // }
        ]

        changePossibleOptionsForm(stateCommon.availableWaresGroups, value, 'waresGroupId', 'waresGroups', objectUpdate)
        // let valueString: string[] = []
        // if (value.includes('all')) {      
        //     const filter = stateCommon.availableWaresGroups.filter((param: IOptions) => !param.disabled)
        //     valueString = filter.map((param: IOptions)=> String(param.id))  
        //     form.setFieldsValue({
        //         waresGroups: filter.map((param: IOptions)=> param.id)   
        //     })
        // }
        // else if (value.length === 0){
        //     valueString = stateCommon.availableWaresGroups.map((param: IOptions) => String(param.id))    
        // }
        // else{
        //     valueString = value.map((i) => String(i))
        // }
        
        // const enabledProducers: string[] = []
        // const enabledTempModes: string[] = []
        // scheduleState.possibleOptions.forEach((i:IPossibleOptions) => {
        //     if(valueString.includes(i.waresGroupId)){
        //         enabledProducers.push(i.producerId)
        //         enabledTempModes.push(i.tempModeId)
        //     }
        // })
        // const newProducers = stateCommon.availableProducers.map((param: IOptions) => ({id: param.id, value: param.value, disabled: !enabledProducers.includes(param.id)} as IOptions))
        // const newTempModes = stateCommon.availableTempModes.map((param: IOptions) => ({id: param.id, value: param.value, disabled: !enabledTempModes.includes(param.id)} as IOptions))
        // const valuesProducers = form.getFieldValue('producers')
        // const valuesTempModes = form.getFieldValue('tempModes')
        // const newValuesProducers = valuesProducers ? valuesProducers.filter((i:string) => enabledProducers.includes(i)) : []
        // const newValuesTempModes = valuesTempModes ? valuesTempModes.filter((i:string) => enabledTempModes.includes(i)) : []
        // form.setFieldsValue({
        //     producers: newValuesProducers,
        //     tempModes: newValuesTempModes
        // })
        // dispatch(commonActions.loadAvailableTempModes(newTempModes))
        // dispatch(commonActions.loadAvailableProducers(newProducers))
    },[changePossibleOptionsForm, dispatch, stateCommon.availableProducers, stateCommon.availableWaresGroups])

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
            upsertLoad={upsertLoad}
            sending={props.sending}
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
        />
    )
}
