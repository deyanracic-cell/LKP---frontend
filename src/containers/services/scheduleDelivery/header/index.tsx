/* eslint-disable */

import React from "react"
import { PageHeaderScheduleDeliveryForm } from "components/services/scheduleDelivery/header"
import { openNotification } from "modules/common"
import { DateFormat, IPageHeaderScheduleDeliveryContainerProps } from "types"
import { downloadExcel } from "containers/main/excel"
import { useSelector } from "react-redux"
import { scheduleDeliveryActions } from "redux/actions"
import { IRootState } from "redux/reducers/state"
import { scheduleDeliveryApi } from "api/scheduleDelivery/api"
import { useAppDispatch } from "redux/store"
import dayjs from "dayjs"
import { TAB_KEYS } from "const/constants"

export const PageHeaderScheduleDeliveryContainer: React.FC<
    IPageHeaderScheduleDeliveryContainerProps
> = ({
    activeTab,
    setActiveTab,
    setParametersVisible,
    setSettingsVisible,
    refreshTbls,
    handleClickAddConditions,
}) => {
    const dispatch = useAppDispatch()
    const instruction = useSelector(
        (state: IRootState) => state.common.instruction.scheduleDelivery
    )
    const stateCommon = useSelector((state: IRootState) => state.common)
    const period = useSelector((state: IRootState) => state.schedule.period)
    const stateUser = useSelector((state: IRootState) => state.user)

    const [excelScheduleDownloadPerformFetch] =
        scheduleDeliveryApi.endpoints.getExcelSchedule.useLazyQuery()
    const [excelConditionsDownloadPerformFetch] =
        scheduleDeliveryApi.endpoints.getExcelConditions.useLazyQuery()

    const handleClickExcel = async () => {
        switch (activeTab) {
            case TAB_KEYS.SCHEDULE:
                dispatch(scheduleDeliveryActions.loading(true))
                try {
                    const response = await excelScheduleDownloadPerformFetch({
                        supplierCode: stateUser.currentSupplier.id,
                        dateFrom: dayjs(
                            period.startDate,
                            DateFormat.toStringDD
                        ).format(DateFormat.toStringDDDot),
                        dateTo: dayjs(
                            period.endDate,
                            DateFormat.toStringDD
                        ).format(DateFormat.toStringDDDot),
                        stores:
                            stateCommon.checkStores.length !==
                            stateCommon.availableStores.length
                                ? stateCommon.checkStores
                                      .map((param) => param.id)
                                      .join(",")
                                : "None",
                    }).unwrap()
                    downloadExcel(
                        response.data,
                        `ГрафикПоставки_${stateUser.currentSupplier.value}.xlsx`,
                        () => dispatch(scheduleDeliveryActions.loading(false))
                    )
                } finally {
                    dispatch(scheduleDeliveryActions.loading(false))
                }
                break
            case TAB_KEYS.CONDITIONS:
                dispatch(scheduleDeliveryActions.loading(true))
                try {
                    const response = await excelConditionsDownloadPerformFetch({
                        login: stateUser.login,
                        supplierCode: stateUser.currentSupplier.id,
                        stores:
                            stateCommon.checkStores.length !==
                            stateCommon.availableStores.length
                                ? stateCommon.checkStores
                                      .map((param) => param.id)
                                      .join(",")
                                : "None",
                    }).unwrap()
                    downloadExcel(
                        response.data,
                        `УсловияПоставки_${stateUser.currentSupplier.value}.xlsx`,
                        () => dispatch(scheduleDeliveryActions.loading(false))
                    )
                } finally {
                    dispatch(scheduleDeliveryActions.loading(false))
                }
                break
            default:
                openNotification(
                    "error",
                    "Ошибка",
                    "Для выбранной вкладки нет отчета"
                )
                break
        }
    }

    return (
        <PageHeaderScheduleDeliveryForm
            setParametersVisible={setParametersVisible}
            setSettingsVisible={setSettingsVisible}
            refreshTbls={refreshTbls}
            stateCommon={stateCommon}
            handleClickExcel={handleClickExcel}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            instruction={instruction}
            handleClickAddConditions={handleClickAddConditions}
        />
    )
}

export default PageHeaderScheduleDeliveryContainer
