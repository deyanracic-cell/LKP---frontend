/* eslint-disable */
import React, { useCallback, useEffect, useMemo, useState } from "react"
import {
    IScheduleDeliveryDays,
    IScheduleInitialModalContent,
    ITabsScheduleDeliveryContainerProps,
} from "types"
import { TableScheduleFormContainer } from "containers/services/scheduleDelivery/body/common"
import { TableScheduleConditionsContainer } from "containers/services/scheduleDelivery/body/conditions"
import { ScheduleApplicationContainer } from "containers/services/scheduleDelivery/body/applications"
import { ModalChangeApplicationContainer } from "containers/services/scheduleDelivery/body/upsertApplication"
import dayjs from "dayjs"
import { openNotification } from "modules/common"
import { useSelector } from "react-redux"
import { scheduleDeliveryActions } from "redux/actions"
import { IRootState } from "redux/reducers/state"
import {
    IScheduleTableConditionsContent,
    IApplicationPreviewRequest,
} from "api/scheduleDelivery/types"
import { scheduleDeliveryApi } from "api/scheduleDelivery/api"
import { useAppDispatch } from "redux/store"
import { TAB_KEYS } from "const/constants"
import { ModalCancelScheduleDeliveryContainer } from "./cancelSchedule"
import { ModalConditionsPreviewContainer } from "./applicationPreview"
import "./styles.css"
export const TabsScheduleDeliveryContainer: React.FC<
    ITabsScheduleDeliveryContainerProps
> = ({
    visibleModalChg,
    setVisibleModalChg,
    title,
    setTitle,
    activeTab,
    setNeedSetDefaultParams,
    visibleModalCancel,
    needSetDefaultParams,
    setVisibleModalCancel,
}) => {
    const dispatch = useAppDispatch()
    const newModalValue = useSelector(
        (state: IRootState) => state.schedule.newModalValue
    )
    const initialModalValue = useSelector(
        (state: IRootState) => state.schedule.initialModalValue
    )
    const user = useSelector((state: IRootState) => state.user)
    const [scroll, setScroll] = useState(0)
    const [sdApplicationId, setSdApplicationId] = useState("")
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
        if (!visibleModalChg && (initialModalValue || newModalValue)) {
            dispatch(scheduleDeliveryActions.setInitialModalValue(null))
            dispatch(scheduleDeliveryActions.setNewModalValue(null))
            setModalEdit(false)
            setSdApplicationId("")
        }
    }, [initialModalValue, newModalValue, visibleModalChg])

    const getHeightSCroll = () => {
        const divCom = document.getElementById("div-common")
        let yDivComm = 0
        let yDivNav = 0
        let yDivHead = 0
        if (divCom) {
            yDivComm = divCom.getBoundingClientRect().height
            const divNav = divCom.getElementsByClassName("ant-tabs-nav")[0]
            if (divNav) yDivNav = divNav.getBoundingClientRect().height

            const divHead = divCom.getElementsByClassName(
                "schedule-page-header"
            )[0]
            if (divHead) {
                yDivHead = divHead.getBoundingClientRect().height
            }
        }
        return yDivComm - yDivNav - yDivHead
    }
    useEffect(() => {
        setScroll(getHeightSCroll())
    }, [])

    const editScheduleDelivery = useCallback(
        (row: IScheduleTableConditionsContent) => {
            dispatch(scheduleDeliveryActions.loadingUpsertApplication(true))
            const deliveryDays: Record<string, number> = {}
            const orderDays: Record<string, number> = {}
            row.deliveryDays.map(
                (p: IScheduleDeliveryDays) =>
                    (deliveryDays[p.day] = p.orderDays)
            )
            row.productOrderDays.map(
                (p: IScheduleDeliveryDays) => (orderDays[p.day] = p.orderDays)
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
                    row.weekendsOrder !== ""
                        ? row.weekendsOrder.split(", ")
                        : [],
                timeOrder:
                    row.timeOrder !== "" ? dayjs(row.timeOrder, "HH:mm") : null,
                itemsOrderDays: orderDays,
                dayDelivery: row.deliveryDays.map(
                    (p: IScheduleDeliveryDays) => p.day
                ),
                deliveryDays: row.deliveryDays,
                productOrderDays: row.productOrderDays,
                dateFrom: row.dateFrom,
                dateTo: row.dateTo,
                temporarySchedule: row.isTemporarySchedule,
            }
            setModalEdit(true)
            setVisibleModalChg(true)
            setTitle("Редактирование условий поставки")
            dispatch(scheduleDeliveryActions.setInitialModalValue(data))
            dispatch(scheduleDeliveryActions.loadingUpsertApplication(false))
        },
        [dispatch, setModalEdit, setVisibleModalChg, setTitle]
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
                "success",
                "Готово",
                "Заявка отправлена на согласование!"
            )
        } finally {
            dispatch(scheduleDeliveryActions.loading(false))
        }
    }

    const cancelScheduleDelivery = useCallback(
        (row: IScheduleTableConditionsContent) => {
            setRowDelete(row)
            setVisibleModalCancel(true)
        },
        // [props]
        [setVisibleModalCancel, setRowDelete]
    )
    const [visiblePreview, setVisiblePreview] = useState(false)

    const previewClick = (requestData: IApplicationPreviewRequest) => {
        setVisiblePreview(true)
        setParamsApplicationRequest(requestData)
    }

    const tableContent = useMemo(() => {
        switch (activeTab) {
            case TAB_KEYS.SCHEDULE:
                return (
                    <div
                        className="TabsScheduleDeliveryContainer__tableContent"
                        style={{
                            maxHeight: scroll,
                            overflowY: "auto",
                            overflowX: "hidden",
                        }}
                    >
                        <TableScheduleFormContainer />
                    </div>
                )
            case TAB_KEYS.CONDITIONS:
                return (
                    <div
                        className="conditions-div TabsScheduleDeliveryContainer__tableContent"
                        style={{ height: scroll }}
                    >
                        <TableScheduleConditionsContainer
                            editScheduleDelivery={editScheduleDelivery}
                            cancelScheduleDelivery={cancelScheduleDelivery}
                        />
                    </div>
                )
            case TAB_KEYS.APPLICATIONS:
                return (
                    <div
                        className="applications-div TabsScheduleDeliveryContainer__tableContent"
                        style={{ height: scroll }}
                    >
                        <ScheduleApplicationContainer
                            visibleModalChg={visibleModalChg}
                            setVisibleModalChg={setVisibleModalChg}
                            setTitle={setTitle}
                            sendSheduleApplication={sendSheduleApplication}
                            setSdApplicationId={setSdApplicationId}
                            setNeedSetDefaultParams={setNeedSetDefaultParams}
                            setModalEdit={setModalEdit}
                        />
                    </div>
                )
            default:
                return <div />
        }
    }, [
        activeTab,
        cancelScheduleDelivery,
        editScheduleDelivery,
        setNeedSetDefaultParams,
        setTitle,
        setVisibleModalChg,
        visibleModalChg,
        scroll,
        sendSheduleApplication,
    ])

    return (
        <div className="TabsScheduleDeliveryContainer">
            {tableContent}
            <ModalChangeApplicationContainer
                visible={visibleModalChg}
                setVisible={setVisibleModalChg}
                title={title}
                sendSheduleApplication={sendSheduleApplication}
                sdApplicationId={sdApplicationId}
                needSetDefaultParams={needSetDefaultParams}
                setNeedSetDefaultParams={setNeedSetDefaultParams}
                modalEdit={modalEdit}
                previewClick={previewClick}
            />
            <ModalCancelScheduleDeliveryContainer
                visible={visibleModalCancel}
                setVisible={setVisibleModalCancel}
                rowDelete={rowDelete}
                setRowDelete={setRowDelete}
            />
            <ModalConditionsPreviewContainer
                visiblePreview={visiblePreview}
                setVisiblePreview={setVisiblePreview}
                paramsApplicationRequest={paramsApplicationRequest}
            />
        </div>
    )
}
