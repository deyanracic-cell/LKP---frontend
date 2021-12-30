import { useEffect, useState} from 'react'
import { Form, message} from 'antd'
import {  AvailableShops, ModalChangeApplicationContainerPropsType } from 'types'
import ModalChangeApplicationForm from 'components/services/scheduledelivery/body/upsertApplication'
import { checkFetchResponse, openNotification } from 'modules/common'
import { SCHEDULE_APPLICATIONS_SENDING, SCHEDULE_APPLICATION_ADD } from 'modules/endpoints'
import { useFetch } from 'hooks'


export function ModalChangeApplicationContainer (props: ModalChangeApplicationContainerPropsType) {    
    const [form] = Form.useForm()
    // const [newChkShops, setCheckShopsValue] = useState(props.stateSchedule.availableShops.map((param) => (param.id)))
    const [filterShops, setFilterShops] = useState(props.stateSchedule.availableShops)

    const [formatsParamsValue, setFormatsParamsValue] = useState(props.stateSchedule.availableFormats.map((param) => (param.id)))
    const [citiesParamsValue, setCitiesParamsValue] = useState(props.stateSchedule.availableCities.map((param) => (param.id)))
    const [upsertLoad, setUpsertLoad] = useState(false)
    const [sending, setSending] = useState([])
    const [needEvenWeek, setNeedEvenWeek] = useState(false)
  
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
        form.setFieldsValue({
            shops: filterShops.map((param) => (param.id))
        })
        // setCheckShopsValue(filterShops.map((param) => (param.id)))
    }, [form, filterShops])

    
    const {
        response: addScheduleApplicationResponse,
        performFetch: addScheduleApplicationPerformFetch,
    } = useFetch(SCHEDULE_APPLICATION_ADD)
    

    const addApplicationRequestStructure = () => {
        return {
            shopList: '',
            waresGroups: '',
            producers: '',
            tempMode: '',

            periodicityNumber: '',
            periodicityValue: '',
            weekendsOrder: '',
            timeOrder: TimeRanges,
            sending: '',
            countDaysDelivery: 0,
            dayDelivery: '',
            weekendsDelivery: '',
            supplierCode: props.currentSupplier.id,
            comment: ''
        }
    }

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
            if ('periodicity' in props.initialModalValue) {
                if(props.initialModalValue.periodicity.number > 1){
                    setNeedEvenWeek(true)
                }
                else{
                    setNeedEvenWeek(false)}
            }
        }
    }, [form, props.initialModalValue])

    const applyParameters = async() => { 
        try {          
          setUpsertLoad(true)  
          const values = await form.validateFields();
        //   let t = form.getFieldsValue()
          const requestData = addApplicationRequestStructure()
          if (!props.commonModalMode) {
            requestData.shopList = values.shops.join(",")
            requestData.waresGroups = values.waresGroups.join(",")
            requestData.producers = values.producers.join(",")
            requestData.tempMode = values.tempMode.join(",")
          }
          requestData.periodicityNumber = values.periodicity.number
          requestData.periodicityValue = values.periodicity.value
          requestData.weekendsOrder = values.weekendsOrder.join(",")
          requestData.timeOrder = values.timeOrder.format('HH:MM:SS')
          requestData.sending = values.sending
          requestData.countDaysDelivery = values.countDaysDelivery
          requestData.dayDelivery = values.dayDelivery.join(",")
          requestData.weekendsDelivery = values.weekendsDelivery.join(",")
          requestData.comment = values.comment ? values.comment  : ''
  
          addScheduleApplicationPerformFetch({
            parameters: [],
            data: {
                app: requestData,
            },
          })

        } catch (error) {
            setUpsertLoad(false)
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
        // setCheckShopsValue={setCheckShopsValue}      
        filterShops={filterShops}
        // newChkShops={newChkShops}
        commanModalMode={props.commonModalMode}
        upsertLoad={upsertLoad}
        sending={sending}
        needEvenWeek={needEvenWeek}
        setNeedEvenWeek={setNeedEvenWeek}
        />
    )
}

