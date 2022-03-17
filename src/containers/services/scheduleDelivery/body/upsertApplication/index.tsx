import { useEffect, useState} from 'react'
import { Form, message} from 'antd'
import { IAvailableShops, IModalChangeApplicationContainerProps, NotCompareWithInitial, IScheduleApplicationAddApi, IScheduleApplicationDataAddApi, IScheduleInitialModalContent, IScheduleDeliveryDays } from 'types'
import {ModalChangeApplicationForm} from 'components/services/scheduleDelivery/body/upsertApplication'
import { checkFetchResponse, openNotification } from 'modules/common'
import { SCHEDULE_AVAILABLE_SENDING, SCHEDULE_APPLICATION_ADD } from 'modules/endpoints'
import { useFetch } from 'hooks'
import { useSelector } from 'react-redux'
import { IRootState } from 'redux/reducers/state'
import { arrWeeksDay } from 'modules/weeksday'


export const ModalChangeApplicationContainer: React.FC<IModalChangeApplicationContainerProps> = (props) => {  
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
        let tableContent: IAvailableShops[] = []
        tableContent = props.stateSchedule.availableShops.filter((element: IAvailableShops) => { 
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
        if (sendApplication){               
            props.sendSheduleApplication(checkResult.data.id)   
        }
        props.setVisible(false)
        setUpsertLoad(false)
        setDefaultParameters()
        //инициируем обновление записи в таблице заявок
        props.setSdApplicationIdUpdateTbl(checkResult.data.id)
    }, [addScheduleApplicationResponse])
    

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
            if ('deliveryDays' in values){
                let t = values.deliveryDays.map((p: IScheduleDeliveryDays, i)=>({ name: p.day, number: i, orderDays:p.orderDays}))
                //@ts-ignore
                setInputList(t)
            }
        }
        else{
            setInputList([])
        }
    }, [form, props.initialModalValue, props.newModalValue])

    const checkChangeOnForm = (oldValues: IScheduleInitialModalContent | null, values: any) => {
        let bool = false
        let count = (arr: any[], val: any) => arr.reduce((count, curr) => (curr === val ? 1:0) + count, 0);
        for(let key in oldValues){
            if (key in NotCompareWithInitial || !(key in values)){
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
            
            let data: IScheduleApplicationDataAddApi = {
                shopList: '',
                waresGroups: '',
                producers: '',
                tempMode: '',
                periodicity: 0,
                weekendsOrder: '',
                timeOrder: '',
                sending: '',
                // countDaysDelivery: 0,
                // dayDelivery: '',
                weekendsDelivery: '',
                comment: '',
                dateFrom: '',
                // orderDays: 0 ,
                deliveryDays: []
                
            }
            let newDataObj: IScheduleApplicationDataAddApi = {...data}
            let oldDataObj: IScheduleApplicationDataAddApi = {...data}
            if (!props.commonModalMode) {
                newDataObj.shopList = values.shops.join(",")
                newDataObj.waresGroups = values.waresGroups ? values.waresGroups.join(",") : ''
                newDataObj.producers = values.producers ? values.producers.join(",") : ''
                newDataObj.tempMode = values.tempMode ? values.tempMode.join(",") : ''
            }
            newDataObj.periodicity = values.periodicity
            newDataObj.weekendsOrder = values.weekendsOrder.join(",")
            newDataObj.timeOrder = values.timeOrder.format('HH:MM')
            newDataObj.sending = values.sending
            // newDataObj.orderDays = values.orderDays
            // newDataObj.dayDelivery = values.dayDelivery.join(",")
            newDataObj.weekendsDelivery = values.weekendsDelivery.join(",")
            newDataObj.comment = values.comment ? values.comment  : ''
            newDataObj.dateFrom = values.dateFrom.format('YYYY-MM-DD')
            let deliveryDays: IScheduleDeliveryDays[] = []
            values.dayDelivery.map((i: string)=> (deliveryDays.push({day: i, orderDays: values.itemsOrderDays[i]} as IScheduleDeliveryDays)))            
            newDataObj.deliveryDays = deliveryDays

            if (props.initialModalValue){                
                oldDataObj.shopList = props.initialModalValue.shops.join(",")
                oldDataObj.waresGroups = props.initialModalValue.waresGroups ? props.initialModalValue.waresGroups.join(",") : ''
                oldDataObj.producers = props.initialModalValue.producers ? props.initialModalValue.producers.join(",") : ''
                oldDataObj.tempMode = props.initialModalValue.tempMode ? props.initialModalValue.tempMode.join(",") : ''
                oldDataObj.periodicity = props.initialModalValue.periodicity
                oldDataObj.weekendsOrder = props.initialModalValue.weekendsOrder ? props.initialModalValue.weekendsOrder.join(",") : ''
                oldDataObj.timeOrder = props.initialModalValue.timeOrder ? props.initialModalValue.timeOrder.format('HH:MM') : ''
                oldDataObj.sending = props.initialModalValue.sending ? props.initialModalValue.sending : ''
                // oldDataObj.orderDays = props.initialModalValue.orderDays
                // oldDataObj.dayDelivery = props.initialModalValue.dayDelivery ? props.initialModalValue.dayDelivery.join(",") : ''
                oldDataObj.weekendsDelivery = props.initialModalValue.weekendsDelivery ? props.initialModalValue.weekendsDelivery.join(",") : ''
                oldDataObj.deliveryDays = props.initialModalValue.deliveryDays ? props.initialModalValue.deliveryDays : []

                // requestData.old_data.dateFrom = props.initialModalValue.dateFrom.format('DD-MM-YYYY')
            }

            let requestData: IScheduleApplicationAddApi = {
                oldData: props.initialModalValue ? {...oldDataObj} : null,
                newData: {...newDataObj},
                supplierCode: props.currentSupplier.id,
                sdApplicationId: props.sdApplicationId ? props.sdApplicationId : '',
                userUuid: currentUser.uuid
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
        setInputList([])
    }
    const [inputList, setInputList] = useState([]);
    
    const handleInputChange = (e: any, index:number) => {
      const { value } = e.target;
      const list = [...inputList];
      //@ts-ignore
      list[index].orderDays = value;
      setInputList(list);
    };
  
    const handleRemoveClick = (name: string) => {
      const list = [...inputList];
      setInputList(list.filter((l: { name: string, number: number, orderDays:number})=> l.name !== name));
    };
  
    const handleAddClick = (name:string, number:string) => {
      let newList = [...inputList, { name: name, number: number, orderDays:1}].sort((a,b) => {return a.number > b.number ? 1 : -1})
        //@ts-ignore
      setInputList(newList);
    };
  
    const handleAddFullClick = () => {
      const weeksday = arrWeeksDay()
      let fr = weeksday.map((param) => ({name: param.name, number: param.number, orderDays: 1}));
      //@ts-ignore
      setInputList(fr);
    };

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
        inputList={inputList}
        handleAddFullClick={handleAddFullClick}
        handleAddClick={handleAddClick}
        handleRemoveClick={handleRemoveClick}
        handleInputChange={handleInputChange}
        />
    )
}

