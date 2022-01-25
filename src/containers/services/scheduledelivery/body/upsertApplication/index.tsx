import { useEffect, useState} from 'react'
import { Form, message} from 'antd'
import {  AvailableShops, ModalChangeApplicationContainerPropsType, NotCompareWithInitial, ScheduleApplicationAddApiType, ScheduleApplicationDataAddApiType, ScheduleApplicationSendApiType, ScheduleInitialModalContentType } from 'types'
import ModalChangeApplicationForm from 'components/services/scheduledelivery/body/upsertApplication'
import { checkFetchResponse, openNotification } from 'modules/common'
import { SCHEDULE_AVAILABLE_SENDING, SCHEDULE_APPLICATION_ADD, SCHEDULE_APPLICATION_SEND } from 'modules/endpoints'
import { useFetch } from 'hooks'
import { useSelector } from 'react-redux'
import { IRootState } from 'redux/reducers/state'


export function ModalChangeApplicationContainer (props: ModalChangeApplicationContainerPropsType) {    
    const [form] = Form.useForm()
    const [filterShops, setFilterShops] = useState(props.stateSchedule.availableShops)

    const [formatsParamsValue, setFormatsParamsValue] = useState(props.stateSchedule.availableFormats.map((param) => (param.id)))
    const [citiesParamsValue, setCitiesParamsValue] = useState(props.stateSchedule.availableCities.map((param) => (param.id)))
    const [upsertLoad, setUpsertLoad] = useState(false)
    const [sending, setSending] = useState([])
    const [formChange, setFormChange] = useState(true)
    const [sendApplication, setSendApplication] = useState(false)
    const currentUser = useSelector(
        (state: IRootState) => state.user
    )
  
    const {
        response: scheduleAvailableSendingResponse,
        performFetch: scheduleAvailableSendingPerformFetch,
    } = useFetch(SCHEDULE_AVAILABLE_SENDING)
        
    useEffect(() => {
        scheduleAvailableSendingPerformFetch({
            parameters: [props.currentSupplier.id]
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
        //@ts-ignore
        setSending(checkResult.data)
    }, [scheduleAvailableSendingResponse])
        
    useEffect(() => {
        //@ts-ignore
        setFormatsParamsValue(props.stateSchedule.availableFormats.map((param) => (param.id)))
    }, [props.stateSchedule.availableFormats])
    
    useEffect(() => {
        //@ts-ignore
        setCitiesParamsValue(props.stateSchedule.availableCities.map((param) => (param.id)))
    }, [props.stateSchedule.availableCities])

    
    useEffect(() => {
        let tableContent: AvailableShops[] = []
        tableContent = props.stateSchedule.availableShops.filter((element: AvailableShops) => { 
            if ((citiesParamsValue.includes(element.city.id)) && (formatsParamsValue.includes(element.format.id))){
                return element;
            } 
        })
        //@ts-ignore
        setFilterShops(tableContent)
    }, [form, formatsParamsValue, citiesParamsValue, props.stateSchedule.availableShops])

  
    useEffect(() => {
        let value = form.getFieldValue('shops')
        let filterShopsId = filterShops.map((param) => (param.id))
        let checkFilterShops
        if(value && value.length > 0){
            checkFilterShops = value.filter((key:string) => {
                if (filterShopsId.includes(key)){
                    return key;
                }
            })
        }
        else{
            checkFilterShops = filterShopsId
        }
        form.setFieldsValue({
            shops: checkFilterShops
        })
        // setCheckShopsValue(filterShops.map((param) => (param.id)))
    }, [form, filterShops])

    
    const {
        response: addScheduleApplicationResponse,
        performFetch: addScheduleApplicationPerformFetch,
    } = useFetch(SCHEDULE_APPLICATION_ADD)

    
    const {
        response: sendScheduleApplicationResponse,
        performFetch: sendScheduleApplicationPerformFetch,
    } = useFetch(SCHEDULE_APPLICATION_SEND)
    
    useEffect(() => {
        const checkResult = checkFetchResponse(addScheduleApplicationResponse)
        if (checkResult.loading) return
        if (checkResult.error) {
            setUpsertLoad(false)
            // openNotification('error', 'Ошибка', checkResult.message)
            message.error('Ошибка при сохранении заяки на изменение графика: ' + checkResult.message, 4)
            return
        }
        if (checkResult.data === undefined) return
        if (sendApplication){      
            sendScheduleApplicationPerformFetch({
                parameters: [],
                data: {
                    app: {
                        sdApplicationId: checkResult.data.id
                    } as ScheduleApplicationSendApiType,
                },
            })
        }
        else{
            props.setVisible(false)
            setUpsertLoad(false)
            setDefaultParameters()
        }
    }, [addScheduleApplicationResponse])
    
    useEffect(() => {
        const checkResult = checkFetchResponse(sendScheduleApplicationResponse)
        if (checkResult.loading) return
        if (checkResult.error) {
            setUpsertLoad(false)
            // openNotification('error', 'Ошибка', checkResult.message)
            message.error('Ошибка при отправлении на согласование заяки на изменение графика: ' + checkResult.message, 4)
            return
        }
        if (checkResult.data === undefined) return
        props.setVisible(false)
        setUpsertLoad(false)
        setDefaultParameters()
    }, [sendScheduleApplicationResponse])

    useEffect(()=> {
        let values = props.newModalValue ? props.newModalValue : props.initialModalValue
        if (values){
            form.setFieldsValue(values)
            if ('formats' in values) {
                setFormatsParamsValue(values.formats)
            }
            if ('cities' in values) {
                setCitiesParamsValue(values.cities)
            }
            if ('shops' in values){
                form.setFieldsValue({
                    shops: values.shops
                })
            }
        }
    }, [form, props.initialModalValue, props.newModalValue])

    const checkChangeOnForm = (oldValues: ScheduleInitialModalContentType | null, values: any) => {
        let bool = false
        let count = (arr: any[], val: any) => arr.reduce((count, curr) => (curr === val ? 1:0) + count, 0);
        for(let key in oldValues){
            if (key in NotCompareWithInitial){
                continue
            }
            let arraysHasSameElements 
            //@ts-ignore
            if(Array.isArray(oldValues[key])){
                //@ts-ignore
                arraysHasSameElements  =  oldValues[key].length === values[key].length 
                //@ts-ignore
                && oldValues[key].reduce((checks: any[], val: any) =>
                //@ts-ignore
                checks.concat(count(oldValues[key], val) === count(values[key], val)), []).every((check: any) => check);
            }
            else{
                //@ts-ignore
                arraysHasSameElements = oldValues[key] === values[key]
            }
            if (!arraysHasSameElements){
                bool = true;
                break;
            }
        }
        return bool;
        
    }

    const applyParameters = async(needSend: boolean) => { 
        try {          
            setUpsertLoad(true)  
            setSendApplication(needSend)
            const values = await form.validateFields();          
            if (props.initialModalValue || props.newModalValue){
                let bool = checkChangeOnForm(props.newModalValue ? props.newModalValue : props.initialModalValue, values)
                if(!bool){
                    throw new Error("Нет данных для изменения!'");              
                }
            }
            
            let data: ScheduleApplicationDataAddApiType = {
                shopList: '',
                waresGroups: '',
                producers: '',
                tempMode: '',
                periodicity: 0,
                weekendsOrder: '',
                timeOrder: '',
                sending: '',
                countDaysDelivery: 0,
                dayDelivery: '',
                weekendsDelivery: '',
                comment: '',
                dateFrom: ''
            }
            let newDataObj: ScheduleApplicationDataAddApiType = {...data}
            let oldDataObj: ScheduleApplicationDataAddApiType = {...data}
            if (!props.commonModalMode) {
                newDataObj.shopList = values.shops.join(",")
                newDataObj.waresGroups = values.waresGroups.join(",")
                newDataObj.producers = values.producers.join(",")
                newDataObj.tempMode = values.tempMode.join(",")
            }
            newDataObj.periodicity = values.periodicity
            newDataObj.weekendsOrder = values.weekendsOrder.join(",")
            newDataObj.timeOrder = values.timeOrder.format('HH:MM:SS')
            newDataObj.sending = values.sending
            newDataObj.countDaysDelivery = values.countDaysDelivery
            newDataObj.dayDelivery = values.dayDelivery.join(",")
            newDataObj.weekendsDelivery = values.weekendsDelivery.join(",")
            newDataObj.comment = values.comment ? values.comment  : ''
            newDataObj.dateFrom = values.dateFrom.format('YYYY-MM-DD')

            if (props.initialModalValue){                
                oldDataObj.shopList = props.initialModalValue.shops.join(",")
                oldDataObj.waresGroups = props.initialModalValue.waresGroups.join(",")
                oldDataObj.producers = props.initialModalValue.producers.join(",")
                oldDataObj.tempMode = props.initialModalValue.tempMode.join(",")
                oldDataObj.periodicity = props.initialModalValue.periodicity
                oldDataObj.weekendsOrder = props.initialModalValue.weekendsOrder.join(",")
                oldDataObj.timeOrder = props.initialModalValue.timeOrder ? props.initialModalValue.timeOrder.format('HH:MM:SS') : ''
                oldDataObj.sending = props.initialModalValue.sending
                oldDataObj.countDaysDelivery = props.initialModalValue.countDaysDelivery
                oldDataObj.dayDelivery = props.initialModalValue.dayDelivery.join(",")
                oldDataObj.weekendsDelivery = props.initialModalValue.weekendsDelivery.join(",")

                // requestData.old_data.dateFrom = props.initialModalValue.dateFrom.format('DD-MM-YYYY')
            }

            let requestData: ScheduleApplicationAddApiType = {
                oldData: props.initialModalValue ? {...oldDataObj} : {},
                newData: {...newDataObj},
                supplierCode: props.currentSupplier.id,
                applicationId: props.initialModalValue && props.initialModalValue.applicationId ? props.initialModalValue.applicationId : '',
                applicantUuid: currentUser.uuid
            }
    
            addScheduleApplicationPerformFetch({
                parameters: [],
                data: {
                    app: requestData,
                },
            })

        } catch (error:any ) {
            setUpsertLoad(false)
            if (error && 'message' in error)
                message.error('Ошибка при сохранении заявки: ' + error.message, 4)
        } 
    }

    const setDefaultParameters = () => {
        form.resetFields()
    }

    return (
        <ModalChangeApplicationForm  
        form={form}
        visible={props.visible}
        setVisible={props.setVisible}
        stateSchedule={props.stateSchedule}
        applyParameters={applyParameters}
        setDefaultParameters={setDefaultParameters}
        formatsParamsValue={formatsParamsValue}
        setFormatsParamsValue={setFormatsParamsValue}
        citiesParamsValue={citiesParamsValue}
        setCitiesParamsValue={setCitiesParamsValue}  
        filterShops={filterShops}
        commanModalMode={props.commonModalMode}
        upsertLoad={upsertLoad}
        sending={sending}
        formChange={formChange}
        setFormChange={setFormChange}
        initialModalValue={props.initialModalValue}
        title={props.title}
        />
    )
}

