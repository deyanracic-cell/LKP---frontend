import { Form } from "antd"
import { ModalCancelScheduleDelivery } from "components/services/scheduleDelivery/body/cancelSchedule"
import { useFetch } from "hooks"
import { checkFetchResponse, openNotification } from "modules/common"
import { SCHEDULE_DELIVERY_CANCEL } from "modules/endpoints"
import { userInfo } from "os"
import { useEffect, useState } from "react"
import { shallowEqual, useSelector } from "react-redux"
import { selectUserState } from "selectors"
import { ICancelScheduleCondContainerProps, IScheduleCancelApi } from "types"


export const ModalCancelScheduleDeliveryContainer: React.FC<
    ICancelScheduleCondContainerProps
> = (props) => {
    const [form] = Form.useForm()
    const [loading, setLoading] = useState(false)
    const userState = useSelector(selectUserState, shallowEqual)

    const {
        response: cancelScheduleResponse,
        performFetch: cancelSchedulePerformFetch,
    } = useFetch(SCHEDULE_DELIVERY_CANCEL)

    const applyParameters = async () => {
        try{
            setLoading(true)
            const values = await form.validateFields()
            
            const requestData: IScheduleCancelApi = {
                supplierCode: userState.currentSupplier.id,
                userUuid: userState.uuid,
                dateFrom: values.dateFrom.format('DD.MM.YYYY'),
                comment: values.comment,
                storeList: props.rowDelete.storeList.map((s)=> s.id).join(','),
                waresGroups: props.rowDelete.waresGroups.map((s)=> s.id).join(','),
                producers: props.rowDelete.producers.map((s)=> s.id).join(','),
                tempMode: props.rowDelete.tempMode.map((s)=> s.id).join(','),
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
        props.setVisible(false)
        form.resetFields()
        //инициируем обновление записи в таблице заявок
        props.setSdApplicationIdUpdateTbl(checkResult.data.id)
    }, [cancelScheduleResponse])

    return (
        <ModalCancelScheduleDelivery
            form={form}
            loading={loading}
            applyParameters={applyParameters}
            visible={props.visible}
            setVisible={props.setVisible}
            
        />
    )
}
