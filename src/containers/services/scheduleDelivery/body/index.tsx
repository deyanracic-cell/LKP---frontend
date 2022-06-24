import { Fragment, useCallback, useEffect, useState } from 'react'
import { Tabs } from 'antd'
import {
    IScheduleApplicationSendApi,
    IScheduleDeliveryDays,
    IScheduleInitialModalContent,
    IScheduleTableConditionsContent,
    ITabsScheduleDeliveryContainerProps,
} from 'types'
import { TableScheduleFormContainer } from 'containers/services/scheduleDelivery/body/common'
import { TableScheduleConditionsContainer } from 'containers/services/scheduleDelivery/body/conditions'
import { ScheduleApplicationContainer } from 'containers/services/scheduleDelivery/body/applications'
import { ModalChangeApplicationContainer } from 'containers/services/scheduleDelivery/body/upsertApplication'
import moment from 'moment'
import { SCHEDULE_APPLICATION_SEND, SCHEDULE_AVAILABLE_SENDING } from 'modules/endpoints'
import { useFetch } from 'hooks'
import { checkFetchResponse, openNotification } from 'modules/common'
import { shallowEqual, useDispatch, useSelector } from 'react-redux'
import { scheduleDeliveryActions } from 'redux/actions'
import { IRootState } from 'redux/reducers/state'
import { ModalCancelScheduleDeliveryContainer } from './cancelSchedule'
import { selectUserState } from "selectors"
const { TabPane } = Tabs

export const TabsScheduleDeliveryContainer: React.FC<
    ITabsScheduleDeliveryContainerProps
> = (props) => {
    const userState = useSelector(selectUserState, shallowEqual)
    const newModalValue = useSelector(
        (state: IRootState) => state.schedule.newModalValue
    )
    const initialModalValue = useSelector(
        (state: IRootState) => state.schedule.initialModalValue
    )
    const [scroll, setScroll] = useState(0)
    const [sdApplicationIdUpdateTbl, setSdApplicationIdUpdateTbl] = useState('')
    const [sdApplicationId, setSdApplicationId] = useState('')
    // const [visibleModalCancel, setVisibleModalCancel] = useState(false)
    const [rowDelete, setRowDelete] = useState({} as IScheduleTableConditionsContent)
    const [modalEdit, setModalEdit] = useState(false)
    const [sending, setSending] = useState([])


    const dispatch = useDispatch()

    useEffect(() => {
        if (!props.visibleModalChg && (initialModalValue || newModalValue)) {
            dispatch(scheduleDeliveryActions.setInitialModalValue(null))
            dispatch(scheduleDeliveryActions.setNewModalValue(null))
            setModalEdit(false)
            setSdApplicationId('')
        }
    }, [dispatch, initialModalValue, newModalValue, props.visibleModalChg])

    useEffect(() => {
        setScroll(getHeightSCroll())
    }, [])

    const getHeightSCroll = () => {
        const divCom = document.getElementById('div-common')
        let yDivComm = 0
        let yDivNav = 0
        let yDivHead = 0
        if (divCom) {
            yDivComm = divCom.getBoundingClientRect().height
            const divNav = divCom.getElementsByClassName('ant-tabs-nav')[0]
            if (divNav) yDivNav = divNav.getBoundingClientRect().height

            const divHead = divCom.getElementsByClassName(
                'schedule-page-header'
            )[0]
            if (divHead) {
                yDivHead = divHead.getBoundingClientRect().height
            }
        }
        return yDivComm - yDivNav - yDivHead
    }

    const {
        response: scheduleAvailableSendingResponse,
        performFetch: scheduleAvailableSendingPerformFetch,
    } = useFetch(SCHEDULE_AVAILABLE_SENDING)

    useEffect(() => {
        scheduleAvailableSendingPerformFetch({
            parameters: { supplierCode: userState.currentSupplier.id },
        })
    }, [scheduleAvailableSendingPerformFetch, userState.currentSupplier])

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

    const editScheduleDelivery = useCallback(
        (row: IScheduleTableConditionsContent) => {
            let orderDays = {}
            row.deliveryDays.map(
                (
                    p: IScheduleDeliveryDays //@ts-ignore
                ) => (orderDays[p.day] = p.orderDays)
            )
            const data: IScheduleInitialModalContent = {
                formats: row.arrObjFormats.map((param) => param.id),
                cities: row.arrObjCities.map((param) => param.id),
                stores: row.storeList.map((param) => param.id),
                waresGroups: row.waresGroups.map((param) => param.id),
                producers: row.producers.map((param) => param.id),
                tempMode: row.tempMode.map((param) => param.id),
                periodicity: row.periodicity.value,
                sending: row.sending.id,
                weekendsOrder:
                    row.weekendsOrder !== ''
                        ? row.weekendsOrder.split(', ')
                        : [],
                timeOrder:
                    row.timeOrder !== ''
                        ? moment(row.timeOrder, 'HH:mm')
                        : null,
                itemsOrderDays: orderDays,
                dayDelivery: row.deliveryDays.map(
                    (p: IScheduleDeliveryDays) => p.day
                ),
                deliveryDays: row.deliveryDays,
            }
            dispatch(scheduleDeliveryActions.setInitialModalValue(data))
            setModalEdit(true)
            props.setVisibleModalChg(true)
            props.setTitle('Редактирование условий поставки')
        },
        [dispatch, props]
    )

    const {
        response: sendScheduleApplicationResponse,
        performFetch: sendScheduleApplicationPerformFetch,
    } = useFetch(SCHEDULE_APPLICATION_SEND)

    useEffect(() => {
        const checkResult = checkFetchResponse(sendScheduleApplicationResponse)
        if (checkResult.loading) return
        if (checkResult.error) {
            openNotification(
                'error',
                'Ошибка при отправлении на согласование заявки на изменение графика: ',
                checkResult.message
            )
            return
        }
        if (checkResult.data === undefined) return

        setSdApplicationIdUpdateTbl(checkResult.data.id)

        openNotification(
            'success',
            'Готово',
            'Заявка отправлена на согласование!'
        )
    }, [sendScheduleApplicationResponse])

    const sendSheduleApplication = (sdApplicationId: string) => {
        sendScheduleApplicationPerformFetch({
            parameters: {},
            data: {
                app: {
                    sdApplicationId: sdApplicationId,
                    userUuid: props.user.uuid,
                } as IScheduleApplicationSendApi,
            },
        })
    }

    const cancelScheduleDelivery = useCallback(( row: IScheduleTableConditionsContent) => {
        setRowDelete(row)
        props.setVisibleModalCancel(true)
        },
    [props])

    return (<Fragment>
        <Tabs
            defaultActiveKey={props.activeTab}
            onChange={(key: string) => {
                props.setActiveTab(key)
            }}
        >
            <TabPane tab="ГРАФИК" key="schedule">
                <div
                    style={{
                        maxHeight: scroll,
                        overflowY: 'auto',
                        overflowX: 'hidden',
                    }}
                >
                    <TableScheduleFormContainer
                        period={props.period}
                        user={props.user}
                        stateSchedule={props.stateSchedule}
                    />
                </div>
            </TabPane>
            <TabPane tab="УСЛОВИЯ" key="conditions">
                <div className="conditions-div" style={{ height: scroll }}>
                    <TableScheduleConditionsContainer
                        user={props.user}
                        stateSchedule={props.stateSchedule}
                        editScheduleDelivery={editScheduleDelivery}
                        cancelScheduleDelivery={cancelScheduleDelivery}
                    />
                </div>
            </TabPane>
            <TabPane tab="ЗАЯВКИ" key="applications">
                <div
                    className='applications-div'
                    style={{height: scroll}}
                >
                    <ScheduleApplicationContainer
                        period={props.period}
                        currentSupplier={props.currentSupplier}
                        user={props.user}
                        stateSchedule={props.stateSchedule}
                        visibleModalChg={props.visibleModalChg}
                        setVisibleModalChg={props.setVisibleModalChg}
                        setTitle={props.setTitle}
                        sendSheduleApplication={sendSheduleApplication}
                        sdApplicationIdUpdateTbl={sdApplicationIdUpdateTbl}
                        setSdApplicationIdUpdateTbl={
                            setSdApplicationIdUpdateTbl
                        }
                        setSdApplicationId={setSdApplicationId}
                        setNeedSetDefaultParams={props.setNeedSetDefaultParams}
                        setModalEdit={setModalEdit}
                    />
                </div>
            </TabPane>
        </Tabs>
        <ModalChangeApplicationContainer
            visible={props.visibleModalChg}
            setVisible={props.setVisibleModalChg}
            stateSchedule={props.stateSchedule}
            currentSupplier={props.user.currentSupplier}
            title={props.title}
            sendSheduleApplication={sendSheduleApplication}
            setSdApplicationIdUpdateTbl={setSdApplicationIdUpdateTbl}
            sdApplicationId={sdApplicationId}
            needSetDefaultParams={props.needSetDefaultParams}
            setNeedSetDefaultParams={props.setNeedSetDefaultParams}
            modalEdit={modalEdit}
            sending={sending}
        />
        <ModalCancelScheduleDeliveryContainer
            visible={props.visibleModalCancel}
            setVisible={props.setVisibleModalCancel}
            rowDelete={rowDelete}
            setRowDelete={setRowDelete}
            setSdApplicationIdUpdateTbl={setSdApplicationIdUpdateTbl}
            sending={sending}
        />
        </Fragment>
)
}
