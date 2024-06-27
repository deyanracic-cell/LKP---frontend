import { useCallback, useEffect, useState } from 'react'
import { Tabs } from 'antd'
import {
    IScheduleDeliveryDays,
    IScheduleInitialModalContent,
    ITabsScheduleDeliveryContainerProps,
} from 'types'
import { TableScheduleFormContainer } from 'containers/services/scheduleDelivery/body/common'
import { TableScheduleConditionsContainer } from 'containers/services/scheduleDelivery/body/conditions'
import { ScheduleApplicationContainer } from 'containers/services/scheduleDelivery/body/applications'
import { ModalChangeApplicationContainer } from 'containers/services/scheduleDelivery/body/upsertApplication'
import dayjs from 'dayjs'
import { openNotification } from 'modules/common'
import { useSelector } from 'react-redux'
import { scheduleDeliveryActions } from 'redux/actions'
import { IRootState } from 'redux/reducers/state'
import { ModalCancelScheduleDeliveryContainer } from './cancelSchedule'
import { ModalConditionsPreviewContainer } from './applicationPreview'
import {
    IScheduleTableConditionsContent,
    IApplicationPreviewRequest,
} from 'api/scheduleDelivery/types'
import { scheduleDeliveryApi } from 'api/scheduleDelivery/api'
import { useAppDispatch } from 'redux/store'

export const TabsScheduleDeliveryContainer: React.FC<
    ITabsScheduleDeliveryContainerProps
> = (props) => {
    const dispatch = useAppDispatch()
    const newModalValue = useSelector(
        (state: IRootState) => state.schedule.newModalValue
    )
    const initialModalValue = useSelector(
        (state: IRootState) => state.schedule.initialModalValue
    )
    const user = useSelector((state: IRootState) => state.user)
    const [scroll, setScroll] = useState(0)
    const [sdApplicationId, setSdApplicationId] = useState('')
    const [paramsApplicationRequest, setParamsApplicationRequest] = useState(
        {} as IApplicationPreviewRequest
    )
    const [rowDelete, setRowDelete] = useState(
        {} as IScheduleTableConditionsContent
    )
    const [modalEdit, setModalEdit] = useState(false)

    const [sendScheduleApplicationPerformFetch] =
        scheduleDeliveryApi.endpoints.sendApplication.useMutation()

    useEffect(() => {
        if (!props.visibleModalChg && (initialModalValue || newModalValue)) {
            dispatch(scheduleDeliveryActions.setInitialModalValue(null))
            dispatch(scheduleDeliveryActions.setNewModalValue(null))
            setModalEdit(false)
            setSdApplicationId('')
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [initialModalValue, newModalValue, props.visibleModalChg])

    useEffect(() => {
        setScroll(getHeightSCroll())
        // eslint-disable-next-line react-hooks/exhaustive-deps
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

    const editScheduleDelivery = useCallback(
        (row: IScheduleTableConditionsContent) => {
            dispatch(scheduleDeliveryActions.loadingUpsertApplication(true))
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
                    row.timeOrder !== '' ? dayjs(row.timeOrder, 'HH:mm') : null,
                itemsOrderDays: orderDays,
                dayDelivery: row.deliveryDays.map(
                    (p: IScheduleDeliveryDays) => p.day
                ),
                deliveryDays: row.deliveryDays,
                dateFrom: row.dateFrom,
                dateTo: row.dateTo,
                temporarySchedule: row.isTemporarySchedule,
            }
            setModalEdit(true)
            props.setVisibleModalChg(true)
            props.setTitle('Редактирование условий поставки')
            dispatch(scheduleDeliveryActions.setInitialModalValue(data))
            dispatch(scheduleDeliveryActions.loadingUpsertApplication(false))
        },
        [dispatch, props]
    )

    const sendSheduleApplication = async (sdApplicationId: string) => {
        try {
            dispatch(scheduleDeliveryActions.loading(true))
            const response = await sendScheduleApplicationPerformFetch({
                sdApplicationId: sdApplicationId,
                userUuid: user.uuid,
            }).unwrap()
            dispatch(
                scheduleDeliveryActions.setSdApplicationIdUpdateTbl(
                    response.data.id
                )
            )

            openNotification(
                'success',
                'Готово',
                'Заявка отправлена на согласование!'
            )
        } finally {
            dispatch(scheduleDeliveryActions.loading(false))
        }
    }

    const cancelScheduleDelivery = useCallback(
        (row: IScheduleTableConditionsContent) => {
            setRowDelete(row)
            props.setVisibleModalCancel(true)
        },
        [props]
    )
    const [visiblePreview, setVisiblePreview] = useState(false)

    const previewClick = (requestData: IApplicationPreviewRequest) => {
        setVisiblePreview(true)
        setParamsApplicationRequest(requestData)
    }

    return (
        <>
            <Tabs
                defaultActiveKey={props.activeTab}
                onChange={(key: string) => {
                    props.setActiveTab(key)
                }}
                items={[
                    {
                        label: 'ГРАФИК',
                        key: 'schedule',
                        children: (
                            <div
                                style={{
                                    maxHeight: scroll,
                                    overflowY: 'auto',
                                    overflowX: 'hidden',
                                }}
                            >
                                <TableScheduleFormContainer />
                            </div>
                        ),
                    },
                    {
                        label: 'УСЛОВИЯ',
                        key: 'conditions',
                        children: (
                            <div
                                className="conditions-div"
                                style={{ height: scroll }}
                            >
                                <TableScheduleConditionsContainer
                                    editScheduleDelivery={editScheduleDelivery}
                                    cancelScheduleDelivery={
                                        cancelScheduleDelivery
                                    }
                                />
                            </div>
                        ),
                    },
                    {
                        label: 'ЗАЯВКИ',
                        key: 'applications',
                        children: (
                            <div
                                className="applications-div"
                                style={{ height: scroll }}
                            >
                                <ScheduleApplicationContainer
                                    visibleModalChg={props.visibleModalChg}
                                    setVisibleModalChg={
                                        props.setVisibleModalChg
                                    }
                                    setTitle={props.setTitle}
                                    sendSheduleApplication={
                                        sendSheduleApplication
                                    }
                                    setSdApplicationId={setSdApplicationId}
                                    setNeedSetDefaultParams={
                                        props.setNeedSetDefaultParams
                                    }
                                    setModalEdit={setModalEdit}
                                />
                            </div>
                        ),
                    },
                ]}
            />
            <ModalChangeApplicationContainer
                visible={props.visibleModalChg}
                setVisible={props.setVisibleModalChg}
                title={props.title}
                sendSheduleApplication={sendSheduleApplication}
                sdApplicationId={sdApplicationId}
                needSetDefaultParams={props.needSetDefaultParams}
                setNeedSetDefaultParams={props.setNeedSetDefaultParams}
                modalEdit={modalEdit}
                previewClick={previewClick}
            />
            <ModalCancelScheduleDeliveryContainer
                visible={props.visibleModalCancel}
                setVisible={props.setVisibleModalCancel}
                rowDelete={rowDelete}
                setRowDelete={setRowDelete}
            />
            <ModalConditionsPreviewContainer
                visiblePreview={visiblePreview}
                setVisiblePreview={setVisiblePreview}
                paramsApplicationRequest={paramsApplicationRequest}
            />
        </>
    )
}
