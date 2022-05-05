import { useEffect, useState } from 'react'
import {
    IAvailableStores,
    IValue,
    IScheduleTableConditionsContentApi,
    IScheduleTableConditionsContent,
    ITableScheduleCondContainerProps,
} from 'types'
import { TableScheduleConditions } from 'components/services/scheduleDelivery/body/conditions/scheduleConditions'
import { checkFetchResponse, openNotification } from 'modules/common'
import { SCHEDULE_CONDITIONS_TABLE } from 'modules/endpoints'
import { useFetch } from 'hooks'
import moment from 'moment'
import { getScrollPaginationTable } from 'modules/utils'
import { IRootState } from 'redux/reducers/state'
import { useSelector, useDispatch } from 'react-redux'
import { scheduleDeliveryActions } from 'redux/actions'

export const TableScheduleConditionsContainer: React.FC<
    ITableScheduleCondContainerProps
> = (props) => {
    const dispatch = useDispatch()
    const [tableConditionsContent, setTableConditionsContent] = useState([])
    const [loadingConditions, setLoadingConditions] = useState(false)
    const [scroll, setScroll] = useState(0)
    const stateCommon = useSelector((state: IRootState) => state.common)

    const {
        response: scheduleConditionsResponse,
        performFetch: scheduleConditionsPerformFetch,
    } = useFetch(SCHEDULE_CONDITIONS_TABLE)

    useEffect(() => {
        refreshTableScheduleConditions()
    }, [props.user.currentSupplier.id, stateCommon.checkStores])

    useEffect(() => {
        if(props.stateSchedule.reloadConditions){
            refreshTableScheduleConditions()
            dispatch(scheduleDeliveryActions.setReloadCommon(false))
        }
    }, [props.stateSchedule.reloadConditions])

    useEffect(() => {
        const scroll = getScrollPaginationTable(
            'conditions-div',
            'schedule-conditions-table'
        ).scroll
        if (scroll) {
            setScroll(scroll)
        }
    }, [tableConditionsContent])

    const refreshTableScheduleConditions = () => {
        if (
            props.user.currentSupplier.id !== '' &&
            stateCommon.checkStores.length > 0
        ) {
            setLoadingConditions(true)
            const checkStores =
                stateCommon.checkStores.length !==
                stateCommon.availableStores.length
                    ? stateCommon.checkStores.map((param) => param.id).join(',')
                    : 'None'
            scheduleConditionsPerformFetch({
                parameters: {
                    login: props.user.login,
                    supplierCode: props.user.currentSupplier.id,
                    stores: checkStores,
                },
            })
        }
    }

    const getTableConditionsContent = (
        data: IScheduleTableConditionsContentApi[]
    ) => {
        const tableContent: IScheduleTableConditionsContent[] = []
        data.forEach((element: IScheduleTableConditionsContentApi, index) => {
            const arrStores: string[] = []
            const arrCities: string[] = []
            const arrObjCities: IValue[] = []
            const arrRegions: string[] = []
            const arrObjRegions: IValue[] = []
            const arrFormats: string[] = []
            const arrObjFormats: IValue[] = []
            element.storeList.forEach((d: IAvailableStores) => {
                arrStores.push(d.value)
                if (!arrCities.includes(d.city.value)) {
                    arrCities.push(d.city.value)
                    arrObjCities.push(d.city)
                }
                if (!arrFormats.includes(d.format.value)) {
                    arrFormats.push(d.format.value)
                    arrObjFormats.push(d.format)
                }
                if (d.region && !arrRegions.includes(d.region.value)) {
                    arrRegions.push(d.region.value)
                    arrObjRegions.push(d.region)
                }
            })
            tableContent.push({
                key: index,
                arrStores: arrStores,
                arrCities: arrCities,
                arrFormats: arrFormats,
                arrRegions: arrRegions,
                waresGroups: element.waresGroups,
                valueWaresGroups: element.waresGroups.map(
                    (e: IValue) => e.value
                ),
                producers: element.producers,
                valueProducers: element.producers.map((e: IValue) => e.value),
                periodicity: element.periodicity,
                periodicityString: element.periodicity.name,
                weekendsOrder: element.weekendsOrder,
                timeOrder:
                    element.timeOrder !== ''
                        ? moment(element.timeOrder, 'HH:mm:ss').format('HH:mm')
                        : '',
                sending: element.sending,
                sendingValue: element.sending.value,
                tempMode: element.tempMode,
                arrObjCities: arrObjCities,
                arrObjFormats: arrObjFormats,
                storeList: element.storeList,
                isCommon: element.isCommon,
                deliveryDays: element.deliveryDays ? element.deliveryDays : [],
            })
        })
        return tableContent
    }

    useEffect(() => {
        const checkResult = checkFetchResponse(scheduleConditionsResponse)
        if (checkResult.loading) return
        if (checkResult.error) {
            setLoadingConditions(false)
            openNotification('error', 'Ошибка', checkResult.message)
            return
        }
        if (checkResult.data === undefined) return
        //@ts-ignore
        setTableConditionsContent(getTableConditionsContent(checkResult.data))
        setLoadingConditions(false)
    }, [scheduleConditionsResponse])

    return (
        <TableScheduleConditions
            tableContent={tableConditionsContent}
            loading={loadingConditions}
            editScheduleDelivery={props.editScheduleDelivery}
            scroll={scroll}
        />
    )
}
