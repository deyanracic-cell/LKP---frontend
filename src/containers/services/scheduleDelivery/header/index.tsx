import { PageHeaderScheduleDeliveryForm } from 'components/services/scheduleDelivery/header'
import { useFetch } from 'hooks'
import { checkFetchResponse, openNotification } from 'modules/common'
import {
    SCHEDULE_EXCEL_DOWNLOAD,
    SCHEDULE_CONDITIONS_EXCEL_DOWNLOAD,
} from 'modules/endpoints'
import { useEffect } from 'react'
import { IPageHeaderScheduleDeliveryContainerProps } from 'types'
import { base64ToBlob, excelMimeTypes } from 'containers/main/excel'
import { useDispatch, useSelector } from 'react-redux'
import { scheduleDeliveryActions } from 'redux/actions'
import { IRootState } from 'redux/reducers/state'

export const PageHeaderScheduleDeliveryContainer: React.FC<
    IPageHeaderScheduleDeliveryContainerProps
> = (props) => {
    const instruction = useSelector(
        (state: IRootState) => state.common.instruction.scheduleDelivery
    )
    const {
        response: excelScheduleDownloadResponse,
        performFetch: excelScheduleDownloadPerformFetch,
    } = useFetch(SCHEDULE_EXCEL_DOWNLOAD)

    const {
        response: excelConditionsDownloadResponse,
        performFetch: excelConditionsDownloadPerformFetch,
    } = useFetch(SCHEDULE_CONDITIONS_EXCEL_DOWNLOAD)


    const dispatch = useDispatch()


    const downloadExcel = (data: string, fileName: string) => {
        const blob = base64ToBlob(data, excelMimeTypes[1])
        const blobUrl = URL.createObjectURL(blob)
        const link: any = document.getElementById('scheduleDownloadExcel')
        if (link === null) return
        link.href = blobUrl
        link.download = `${fileName}_${props.currentSupplier.value}.xlsx`
        link.click()
        URL.revokeObjectURL(blobUrl)
    }

    useEffect(() => {
        const checkResult = checkFetchResponse(excelScheduleDownloadResponse)
        if (checkResult.loading) return
        if (checkResult.error) {
            dispatch(scheduleDeliveryActions.loading(false))
            openNotification('error', 'Ошибка', checkResult.message)
            return
        }
        if (checkResult.data === undefined) return
        downloadExcel(checkResult.data, 'ГрафикПоставки')
        dispatch(scheduleDeliveryActions.loading(false))
    }, [excelScheduleDownloadResponse])

    useEffect(() => {
        const checkResult = checkFetchResponse(excelConditionsDownloadResponse)
        if (checkResult.loading) return
        if (checkResult.error) {
            dispatch(scheduleDeliveryActions.loading(false))
            openNotification('error', 'Ошибка', checkResult.message)
            return
        }
        if (checkResult.data === undefined) return
        downloadExcel(checkResult.data, 'УсловияПоставки')
        dispatch(scheduleDeliveryActions.loading(false))
    }, [excelConditionsDownloadResponse])


    const handleClickExcel = (event: any) => {
        switch (props.activeTab) {
            case 'schedule':
                dispatch(scheduleDeliveryActions.loading(true))
                excelScheduleDownloadPerformFetch({
                    parameters: {
                        supplierCode: props.currentSupplier.id,
                        dateFrom:
                            props.period.startDate.moment.format('DD.MM.YYYY'),
                        dateTo: props.period.endDate.moment.format(
                            'DD.MM.YYYY'
                        ),
                        stores:
                            props.stateCommon.checkStores.length !==
                            props.stateCommon.availableStores.length
                                ? props.stateCommon.checkStores
                                      .map((param) => param.id)
                                      .join(',')
                                : 'None',
                    },
                })
                break
            case 'conditions':
                dispatch(scheduleDeliveryActions.loading(true))
                excelConditionsDownloadPerformFetch({
                    parameters: {
                        login: props.user.login,
                        supplierCode: props.currentSupplier.id,
                        stores:
                            props.stateCommon.checkStores.length !==
                            props.stateCommon.availableStores.length
                                ? props.stateCommon.checkStores
                                      .map((param) => param.id)
                                      .join(',')
                                : 'None',
                    },
                })
                break
            default:
                openNotification(
                    'error',
                    'Ошибка',
                    'Для выбранной вкладки нет отчета'
                )
                break
        }
    }

    return (
        <PageHeaderScheduleDeliveryForm
            setParametersVisible={props.setParametersVisible}
            setSettingsVisible={props.setSettingsVisible}
            refreshTbls={props.refreshTbls}
            user={props.user}
            stateSchedule={props.stateSchedule}
            stateCommon={props.stateCommon}
            handleClickExcel={handleClickExcel}
            activeTab={props.activeTab}
            instruction={instruction}
            handleClickAddConditions={props.handleClickAddConditions}
        />
    )
}

export default PageHeaderScheduleDeliveryContainer
