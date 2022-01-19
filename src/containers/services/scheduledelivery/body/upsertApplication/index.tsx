import { useEffect, useState} from 'react'
import { Form, message} from 'antd'
import {  AvailableShops, ModalChangeApplicationContainerPropsType, NotCompareWithInitial, ScheduleApplicationAddApiType, ScheduleApplicationDataAddApiType } from 'types'
import ModalChangeApplicationForm from 'components/services/scheduledelivery/body/upsertApplication'
import { checkFetchResponse, openNotification } from 'modules/common'
import { SCHEDULE_APPLICATIONS_SENDING, SCHEDULE_APPLICATION_ADD } from 'modules/endpoints'
import { useFetch } from 'hooks'


export function ModalChangeApplicationContainer (props: ModalChangeApplicationContainerPropsType) {    
    const [form] = Form.useForm()
    const [filterShops, setFilterShops] = useState(props.stateSchedule.availableShops)

    const [formatsParamsValue, setFormatsParamsValue] = useState(props.stateSchedule.availableFormats.map((param) => (param.id)))
    const [citiesParamsValue, setCitiesParamsValue] = useState(props.stateSchedule.availableCities.map((param) => (param.id)))
    const [upsertLoad, setUpsertLoad] = useState(false)
    const [sending, setSending] = useState([])
    const [formChange, setFormChange] = useState(true)
  
    const {
        response: scheduleApplicationsSendingResponse,
        performFetch: scheduleApplicationsSendingPerformFetch,
    } = useFetch(SCHEDULE_APPLICATIONS_SENDING)
        
    useEffect(() => {
        scheduleApplicationsSendingPerformFetch({
            parameters: [props.currentSupplier.id]
          })
    }, [scheduleApplicationsSendingPerformFetch, props.currentSupplier])

    useEffect(() => {
        const checkResult = checkFetchResponse(scheduleApplicationsSendingResponse)
        if (checkResult.loading) return
        if (checkResult.error) {
            openNotification('error', 'Ошибка', checkResult.message)
            return
        }
        if (checkResult.data === undefined) return
        //@ts-ignore
        setSending(checkResult.data)
    }, [scheduleApplicationsSendingResponse])
        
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
        props.setVisible(false)
        setUpsertLoad(false)
        setDefaultParameters()
    }, [addScheduleApplicationResponse])

    useEffect(()=> {
        if (props.initialModalValue){
            form.setFieldsValue(props.initialModalValue)
            if ('formats' in props.initialModalValue) {
                setFormatsParamsValue(props.initialModalValue.formats)
            }
            if ('cities' in props.initialModalValue) {
                setCitiesParamsValue(props.initialModalValue.cities)
            }
            if ('shops' in props.initialModalValue){
                form.setFieldsValue({
                    shops: props.initialModalValue.shops
                })
            }
        }
    }, [form, props.initialModalValue])

    const applyParameters = async() => { 
        try {          
            setUpsertLoad(true)  
            const values = await form.validateFields();          
            if (props.initialModalValue){
                let bool = false
                let count = (arr: any[], val: any) => arr.reduce((count, curr) => (curr === val ? 1:0) + count, 0);
                for(let key in props.initialModalValue){
                    if (key in NotCompareWithInitial){
                        continue
                    }
                    let arraysHasSameElements 
                    //@ts-ignore
                    if(Array.isArray(props.initialModalValue[key])){
                        //@ts-ignore
                        arraysHasSameElements  =  props.initialModalValue[key].length === values[key].length 
                        //@ts-ignore
                        && props.initialModalValue[key].reduce((checks: any[], val: any) =>
                        //@ts-ignore
                        checks.concat(count(props.initialModalValue[key], val) === count(values[key], val)), []).every((check: any) => check);
                    }
                    else{
                        //@ts-ignore
                        arraysHasSameElements = props.initialModalValue[key] === values[key]
                    }
                    if (!arraysHasSameElements){
                        bool = true;
                        break;
                    }
                }
                if(!bool){
                    throw new Error("Измените первоначальные данные, чтобы сохранить заявку'");              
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
            let new_data: ScheduleApplicationDataAddApiType = {...data}
            let old_data: ScheduleApplicationDataAddApiType = {...data}
            if (!props.commonModalMode) {
                new_data.shopList = values.shops.join(",")
                new_data.waresGroups = values.waresGroups.join(",")
                new_data.producers = values.producers.join(",")
                new_data.tempMode = values.tempMode.join(",")
            }
            new_data.periodicity = values.periodicity
            new_data.weekendsOrder = values.weekendsOrder.join(",")
            new_data.timeOrder = values.timeOrder.format('HH:MM:SS')
            new_data.sending = values.sending
            new_data.countDaysDelivery = values.countDaysDelivery
            new_data.dayDelivery = values.dayDelivery.join(",")
            new_data.weekendsDelivery = values.weekendsDelivery.join(",")
            new_data.comment = values.comment ? values.comment  : ''
            new_data.dateFrom = values.dateFrom.format('YYYY-MM-DD')

            if (props.initialModalValue){                
                old_data.shopList = props.initialModalValue.shops.join(",")
                old_data.waresGroups = props.initialModalValue.waresGroups.join(",")
                old_data.producers = props.initialModalValue.producers.join(",")
                old_data.tempMode = props.initialModalValue.tempMode.join(",")
                old_data.periodicity = props.initialModalValue.periodicity
                old_data.weekendsOrder = props.initialModalValue.weekendsOrder.join(",")
                old_data.timeOrder = props.initialModalValue.timeOrder ? props.initialModalValue.timeOrder.format('HH:MM:SS') : ''
                old_data.sending = props.initialModalValue.sending
                old_data.countDaysDelivery = props.initialModalValue.countDaysDelivery
                old_data.dayDelivery = props.initialModalValue.dayDelivery.join(",")
                old_data.weekendsDelivery = props.initialModalValue.weekendsDelivery.join(",")

                // requestData.old_data.dateFrom = props.initialModalValue.dateFrom.format('DD-MM-YYYY')
            }

            let requestData: ScheduleApplicationAddApiType = {
                old_data: props.initialModalValue ? {...old_data} : null,
                new_data: {...new_data},
                supplierCode: props.currentSupplier.id,
                applicationId: ''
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
        />
    )
}

