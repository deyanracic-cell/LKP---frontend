import { Form } from "antd"
import { ModalCancelScheduleDelivery } from "components/services/scheduleDelivery/body/cancelSchedule"
import { useFetch } from "hooks"
import _ from "lodash"
import { checkFetchResponse, openNotification } from "modules/common"
import { SCHEDULE_AVAILABLE_SENDING, SCHEDULE_DELIVERY_CANCEL } from "modules/endpoints"
import { useCallback, useEffect, useState } from "react"
import { shallowEqual, useSelector } from "react-redux"
import { IRootState } from "redux/reducers/state"
import { selectUserState } from "selectors"
import { IAvailableStores, ICancelScheduleCondContainerProps, IScheduleCancelApi, IValue } from "types"


export const ModalCancelScheduleDeliveryContainer: React.FC<
    ICancelScheduleCondContainerProps
> = (props) => {
    const [form] = Form.useForm()
    const [loading, setLoading] = useState(false)
    const userState = useSelector(selectUserState, shallowEqual)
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

    useEffect(() => {
        setFormatsParamsValue(
            stateCommon.availableFormats.map((param:IValue) => param.id)
        )
    }, [stateCommon.availableFormats])

    useEffect(() => {
        setCitiesParamsValue(
            stateCommon.availableCities.map((param:IValue) => param.id)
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
        const filterStoresId = filterStores.map((param:IValue) => param.id)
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
        response: cancelScheduleResponse,
        performFetch: cancelSchedulePerformFetch,
    } = useFetch(SCHEDULE_DELIVERY_CANCEL)

    const applyParameters = async () => {
        try{
            setLoading(true)
            const values = await form.validateFields()
            let requestData: IScheduleCancelApi = {} as IScheduleCancelApi
            if(_.isEmpty(props.rowDelete)){
                requestData =  {
                    supplierCode: userState.currentSupplier.id,
                    userUuid: userState.uuid,
                    dateFrom: values.dateFrom.format('DD.MM.YYYY'),
                    comment: values.comment,
                    storeList: values.stores.join(','),
                    waresGroups: values.waresGroup as string,
                    producers: values.producer as string,
                    tempMode: values.tempMode.join(','),
                }
            }
            else{
                requestData = {
                    supplierCode: userState.currentSupplier.id,
                    userUuid: userState.uuid,
                    dateFrom: values.dateFrom.format('DD.MM.YYYY'),
                    comment: values.comment,
                    storeList: props.rowDelete.storeList.map((s)=> s.id).join(','),
                    waresGroups: props.rowDelete.waresGroups.map((s)=> s.id).join(','),
                    producers: props.rowDelete.producers.map((s)=> s.id).join(','),
                    tempMode: props.rowDelete.tempMode.map((s)=> s.id).join(','),
                }

            }

            cancelSchedulePerformFetch({
                data: requestData,
            })  
        } catch (error: any) {
            setLoading(false)
            if (error && 'message' in error)
                openNotification(
                    'error',
                    'Ошибка',
                    error.message
                )
        }      
    }

    useEffect(() => {
        const checkResult = checkFetchResponse(cancelScheduleResponse)
        if (checkResult.loading) return
        if (checkResult.error) {
            openNotification('error', 'Ошибка', checkResult.message)
            setLoading(false)
            return
        }
        if (checkResult.data === undefined) return
        setLoading(false)
        closeModal()
        //инициируем обновление записи в таблице заявок
        props.setSdApplicationIdUpdateTbl(checkResult.data.id)
    }, [cancelScheduleResponse])

    const closeModal = useCallback(() => {
        props.setVisible(false) 
        props.setRowDelete({})
        form.resetFields()
        const arrCities = stateCommon.availableCities.map((param: IValue) => param.id)
        const arrFormats = stateCommon.availableFormats.map((param: IValue) => param.id)
        setCitiesParamsValue(arrCities)
        setFormatsParamsValue(arrFormats)
    },[form, props, stateCommon.availableCities, stateCommon.availableFormats])

    return (
        <ModalCancelScheduleDelivery
            form={form}
            loading={loading}
            applyParameters={applyParameters}
            visible={props.visible}
            setVisible={props.setVisible}
            rowDelete={props.rowDelete}
            closeModal={closeModal}
            stateCommon={stateCommon}
            setFormatsParamsValue={setFormatsParamsValue}
            setCitiesParamsValue={setCitiesParamsValue}
            filterStores={filterStores}
            sending={props.sending}
            
            
        />
    )
}
