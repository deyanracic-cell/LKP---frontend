/* eslint-disable */

import React, { useEffect, useState, useRef, useCallback } from "react"
import {
    IAvailableStores,
    DateType,
    IValue,
    IScheduleApplicationContainerProps,
    IScheduleInitialModalContent,
    IScheduleDeliveryDays,
    IModalInfoParams,
    DateFormat,
} from "types"
import { TableScheduleApplication } from "components/services/scheduleDelivery/body/applications"
import { openNotification } from "modules/common"
import dayjs from "dayjs"
import { scheduleDeliveryActions } from "redux/actions"
import { useSelector } from "react-redux"
import { IRootState } from "redux/reducers/state"
import { getScrollPaginationTable } from "modules/utils"
import { IScheduleTableConditionsContentApi } from "api/scheduleDelivery/types"
// eslint-disable-next-line
import { ModalInfoApplicationContainer } from "./modalInfo"
import { scheduleDeliveryApi } from "api/scheduleDelivery/api"
import { useAppDispatch } from "redux/store"

export const ScheduleApplicationContainer: React.FC<
    IScheduleApplicationContainerProps
> = (props) => {
    const dispatch = useAppDispatch()
    const stateCommon = useSelector((state: IRootState) => state.common)
    const stateSchedule = useSelector((state: IRootState) => state.schedule)
    const user = useSelector((state: IRootState) => state.user)
    const [statusParamsValue, setStatusParamsValue] = useState("None")
    const [fromParamsValue, setFromParamsValue] = useState("None")
    const initialDate = {
        start: {
            dayjs: dayjs().add(-1, "month"),
            dateString: dayjs().add(-1, "month").format(DateFormat.toStringDD),
        } as DateType,
        end: {
            dayjs: dayjs(),
            dateString: dayjs().format(DateFormat.toStringDD),
        } as DateType,
    }

    const [newStartDate, setNewStartDate] = useState(initialDate.start)
    const [newEndDate, setNewEndDate] = useState(initialDate.end)
    const [comment, setComment] = useState("")

    const timer = useRef(null)
    const timerMs = 1000
    const [spinDate, setSpinDate] = useState(true)
    const [spinStatus, setSpinStatus] = useState(true)
    const [spinFrom, setSpinFrom] = useState(true)

    const [visibleModalInfo, setVisibleModalInfo] = useState(false)
    const [modalInfoParams, setModalInfoParams] = useState(
        {} as IModalInfoParams
    )
    const [pageSize, setPageSize] = useState(10)
    const [
        scheduleApplicationsPerformFetch,
        { data: tableContent, isFetching: loadingApplications },
    ] = scheduleDeliveryApi.endpoints.getApplications.useLazyQuery()
    const [
        scheduleApplicationDataUpdateTblPerformFetch,
        { isLoading: loadingUpdateApplication },
    ] = scheduleDeliveryApi.endpoints.updateApplication.useMutation()

    const [
        deleteScheduleApplicationPerformFetch,
        { isLoading: loadingDelete },
    ] = scheduleDeliveryApi.endpoints.deleteApplication.useMutation()
    const [
        scheduleApplicationEditDataPerformFetch,
        { isFetching: loadingApplication },
    ] = scheduleDeliveryApi.endpoints.getApplicationEditData.useLazyQuery()

    useEffect(() => {
        const pagePagination = getScrollPaginationTable(
            "applications-div",
            "application-table"
        ).pagination
        if (pagePagination) {
            setPageSize(pagePagination)
        }
    }, [tableContent])

    useEffect(() => {
        if (stateSchedule.reloadApplications) {
            // eslint-disable-next-line
            refreshTableScheduleApplications()
            dispatch(scheduleDeliveryActions.setReloadApplications(false))
        }
    }, [stateSchedule.reloadApplications])

    useEffect(() => {
        if (timer.current) {
            // @ts-ignore
            clearTimeout(timer.current)
        }
        // @ts-ignore
        timer.current = setTimeout(() => {
            // eslint-disable-next-line
            refreshTableScheduleApplications()
        }, timerMs)
        // @ts-ignore
        return () => clearTimeout(timer.current)
    }, [
        user.currentSupplier.id,
        newStartDate,
        newEndDate,
        stateCommon.checkStores,
        statusParamsValue,
        fromParamsValue,
    ])

    useEffect(() => {
        setSpinDate(true)
        setSpinStatus(true)
        setSpinFrom(true)
    }, [stateCommon.checkStores])

    useEffect(() => {
        if (stateSchedule.sdApplicationIdUpdateTbl !== "") {
            scheduleApplicationDataUpdateTblPerformFetch({
                sdApplicationId: stateSchedule.sdApplicationIdUpdateTbl,
                queryApplications: {
                    supplierCode: user.currentSupplier.id,
                    userUuid: user.uuid,
                    dateFrom: newStartDate.dayjs.format(
                        DateFormat.toStringDDDot
                    ),
                    dateTo: newEndDate.dayjs.format(DateFormat.toStringDDDot),
                    stores:
                        stateCommon.checkStores.length !==
                        stateCommon.availableStores.length
                            ? stateCommon.checkStores
                                  .map((param: IValue) => param.id)
                                  .join(",")
                            : "None",
                    status: statusParamsValue,
                    from: fromParamsValue,
                },
            })
        }
    }, [stateSchedule.sdApplicationIdUpdateTbl])

    const scheduleApplicationEditData = async (
        sdApplicationId: string,
        applicationNumber: number,
        // eslint-disable-next-line
        comment: string
    ) => {
        try {
            dispatch(scheduleDeliveryActions.loadingUpsertApplication(true))
            props.setVisibleModalChg(true)
            setComment(comment)
            props.setTitle("Редактирование заявки №" + applicationNumber)
            const response =
                await scheduleApplicationEditDataPerformFetch(
                    sdApplicationId
                ).unwrap()

            if (Object.keys(response.data.oldData).length) {
                props.setModalEdit(true)
                dispatch(
                    scheduleDeliveryActions.setInitialModalValue(
                        getContentOldNewData(response.data.oldData)
                    )
                )
            }
            props.setSdApplicationId(response.data.sdApplicationId)
            const newData = getContentOldNewData(response.data.newData)

            dispatch(scheduleDeliveryActions.setNewModalValue(newData))
        } finally {
            dispatch(scheduleDeliveryActions.loadingUpsertApplication(false))
        }
    }

    const scheduleApplicationInfo = (
        sdApplicationId: string,
        applicationNumber: number,
        statusTag: JSX.Element,
        needApprovalSupplier: boolean
    ) => {
        setVisibleModalInfo(true)
        setModalInfoParams({
            sdApplicationId: sdApplicationId,
            applicationNumber: applicationNumber,
            statusTag: statusTag,
            needApprovalSupplier: needApprovalSupplier,
        })
    }

    const getContentOldNewData = (row: IScheduleTableConditionsContentApi) => {
        const arrStores: string[] = []
        const arrCities: string[] = []
        const arrFormats: string[] = []
        row.storeList.forEach((d: IAvailableStores) => {
            arrStores.push(d.id)
            if (!arrCities.includes(d.city.id)) {
                arrCities.push(d.city.id)
            }
            if (!arrFormats.includes(d.format.id)) {
                arrFormats.push(d.format.id)
            }
        })
        let deliveryDays: Record<string, number> = {}
        let orderDays: Record<string, number> = {}
        row.deliveryDays.map(
            (p: IScheduleDeliveryDays) => (deliveryDays[p.day] = p.orderDays)
        )
        row.productOrderDays.map(
            (p: IScheduleDeliveryDays) => (orderDays[p.day] = p.orderDays)
        )
        return {
            formats: arrFormats,
            cities: arrCities,
            stores: arrStores,
            waresGroups: row.waresGroups.map((param) => param.id),
            producers: row.producers.map((param) => param.id),
            tempMode: row.tempMode.map((param) => param.id),
            periodicity: row.periodicity.value,
            sending: row.sending.id,
            weekendsOrder:
                row.weekendsOrder !== "" ? row.weekendsOrder.split(", ") : [],
            timeOrder:
                row.timeOrder !== "" ? dayjs(row.timeOrder, "HH:mm") : null,
            itemsOrderDays: orderDays,
            dayDelivery: row.deliveryDays.map(
                (p: IScheduleDeliveryDays) => p.day
            ),
            comment: comment,
            deliveryDays: row.deliveryDays,
            productOrderDays: row.productOrderDays,
            dateFrom: row.dateFrom,
            dateTo: row.dateTo,
            temporarySchedule: row.isTemporarySchedule,
        } as IScheduleInitialModalContent
    }

    const refreshTableScheduleApplications = useCallback(() => {
        setSpinDate(false)
        setSpinStatus(false)
        setSpinFrom(false)
        if (
            user.currentSupplier.id !== "" &&
            stateCommon.checkStores.length > 0
        ) {
            //   setLoading(true);
            scheduleApplicationsPerformFetch({
                supplierCode: user.currentSupplier.id,
                userUuid: user.uuid,
                dateFrom: newStartDate.dayjs.format(DateFormat.toStringDDDot),
                dateTo: newEndDate.dayjs.format(DateFormat.toStringDDDot),
                stores:
                    stateCommon.checkStores.length !==
                    stateCommon.availableStores.length
                        ? stateCommon.checkStores
                              .map((param: IValue) => param.id)
                              .join(",")
                        : "None",
                status: statusParamsValue,
                from: fromParamsValue,
            })
        }
    }, [
        fromParamsValue,
        newEndDate.dayjs,
        newStartDate.dayjs,
        scheduleApplicationsPerformFetch,
        stateCommon.availableStores.length,
        stateCommon.checkStores,
        statusParamsValue,
        user.currentSupplier.id,
        user.uuid,
    ])

    const datePickerOnChangeHandler = (date: any, dateString: string[]) => {
        if (date === null) {
            setNewStartDate(initialDate.start)
            setNewEndDate(initialDate.end)
        } else {
            setNewStartDate({ dayjs: date[0], dateString: dateString[0] })
            setNewEndDate({ dayjs: date[1], dateString: dateString[1] })
        }
        setSpinDate(true)
    }

    const statusOnChange = (value: string) => {
        setStatusParamsValue(value)
        setSpinStatus(true)
    }

    const fromOnChange = (value: string) => {
        setFromParamsValue(value)
        setSpinFrom(true)
    }

    const deleteSheduleApplication = async (sdApplicationId: string) => {
        try {
            await deleteScheduleApplicationPerformFetch({
                sdApplicationId: sdApplicationId,
                userUuid: user.uuid,
                queryApplications: {
                    supplierCode: user.currentSupplier.id,
                    userUuid: user.uuid,
                    dateFrom: newStartDate.dayjs.format(
                        DateFormat.toStringDDDot
                    ),
                    dateTo: newEndDate.dayjs.format(DateFormat.toStringDDDot),
                    stores:
                        stateCommon.checkStores.length !==
                        stateCommon.availableStores.length
                            ? stateCommon.checkStores
                                  .map((param: IValue) => param.id)
                                  .join(",")
                            : "None",
                    status: statusParamsValue,
                    from: fromParamsValue,
                },
            }).unwrap()
            openNotification("success", "Готово", "Заявка удалена!")
        } finally {
        }
    }

    return (
        <>
            <TableScheduleApplication
                tableContent={tableContent ? tableContent : []}
                loading={
                    loadingApplications ||
                    loadingDelete ||
                    loadingUpdateApplication ||
                    loadingApplication
                }
                newStartDate={newStartDate}
                newEndDate={newEndDate}
                datePickerOnChangeHandler={datePickerOnChangeHandler}
                statusParamsValue={statusParamsValue}
                statusOnChange={statusOnChange}
                fromParamsValue={fromParamsValue}
                fromOnChange={fromOnChange}
                spinDate={spinDate}
                spinStatus={spinStatus}
                spinFrom={spinFrom}
                scheduleApplicationEditData={scheduleApplicationEditData}
                scheduleApplicationInfo={scheduleApplicationInfo}
                sendSheduleApplication={props.sendSheduleApplication}
                deleteSheduleApplication={deleteSheduleApplication}
                pageSize={pageSize}
                setPageSize={setPageSize}
                user={user}
            />
            <ModalInfoApplicationContainer
                modalInfoParams={modalInfoParams}
                visible={visibleModalInfo}
                setVisible={setVisibleModalInfo}
            />
        </>
    )
}
