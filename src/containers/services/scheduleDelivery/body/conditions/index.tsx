import { useEffect, useState } from 'react'
import {
    IAvailableStores,
    IValue,
    IScheduleTableConditionsContentApi,
    IScheduleTableConditionsContent,
    ITableScheduleCondContainerProps,
    ITableScheduleConditionsFilters,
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
    const [tableConditionsContent, setTableConditionsContent] = useState([] as IScheduleTableConditionsContent[])
    const [loadingConditions, setLoadingConditions] = useState(false)
    const [scroll, setScroll] = useState(0)
    const stateCommon = useSelector((state: IRootState) => state.common)
    const [tableConditionsFilters, setTableConditionsFilters] = useState({
                                                                            format: null, 
                                                                            region: null, 
                                                                            city: null, 
                                                                            store: null, 
                                                                            waresGroup: null, 
                                                                            producer: null, 
                                                                            sending: null
                                                                        } as ITableScheduleConditionsFilters)
                                                                        
    const [tableConditionsFiltersValue, setTableConditionsFiltersValue] = useState(
        null as null | ITableScheduleConditionsFilters
    )

    const {
        response: scheduleConditionsResponse,
        performFetch: scheduleConditionsPerformFetch,
    } = useFetch(SCHEDULE_CONDITIONS_TABLE)

    useEffect(() => {
        refreshTableScheduleConditions()
    }, [props.user.currentSupplier.id, stateCommon.checkStores])

    useEffect(() => {
        setTableConditionsFiltersValue(null)
    }, [props.user.currentSupplier.id])

    useEffect(() => {
        if(props.stateSchedule.reloadConditions){
            refreshTableScheduleConditions()
            dispatch(scheduleDeliveryActions.setReloadConditions(false))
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
                    ? stateCommon.checkStores.map((param: IValue) => param.id).join(',')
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
        const filterFormat: string[] = []
        const filterRegion: string[] = []
        const filterCity: string[] = []
        const filterStore: string[] = []
        const filterWaresGroup: string[] = []
        const filterProducer: string[] = []
        const filterSending: string[] = []

        data.forEach((element: IScheduleTableConditionsContentApi, index) => {
            const arrStores: string[] = []
            const arrCities: string[] = []
            const arrObjCities: IValue[] = []
            const arrRegions: string[] = []
            const arrObjRegions: IValue[] = []
            const arrFormats: string[] = []
            const arrObjFormats: IValue[] = []
            const arrProducers: string[] = []
            const arrWaresgroups: string[] = []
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
                //ЗАПОЛНЯЕМ ФИЛЬТРЫ
                if (!filterFormat.includes(d.format.value)) {
                    filterFormat.push(d.format.value)
                }
                if (d.region && !filterRegion.includes(d.region.value)) {
                    filterRegion.push(d.region.value)
                }
                if (!filterCity.includes(d.city.value)) {
                    filterCity.push(d.city.value)
                }
                if (!filterStore.includes(d.value)) {
                    filterStore.push(d.value)
                }
            })
            element.producers.forEach((e: IValue) => {
                if (!filterProducer.includes(e.value)) {
                    filterProducer.push(e.value)
                }
                arrProducers.push(e.value)
            })
            element.waresGroups.forEach((e: IValue) => {
                if (!filterWaresGroup.includes(e.value)) {
                    filterWaresGroup.push(e.value)
                }
                arrWaresgroups.push(e.value)
            })
            if (!filterSending.includes(element.sending.value)) {
                filterSending.push(element.sending.value)
            }

            tableContent.push({
                key: index,
                arrStores: arrStores,
                arrCities: arrCities,
                arrFormats: arrFormats,
                arrRegions: arrRegions,
                waresGroups: element.waresGroups,
                valueWaresGroups: arrWaresgroups,
                producers: element.producers,
                valueProducers: arrProducers,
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
                deliveryDays: element.deliveryDays ? element.deliveryDays : [],
                dateFromTo: element.dateFrom ? 'с '+element.dateFrom : element.dateTo ? 'по '+element.dateTo : '',
                rowClass: element.dateFrom !== '' ? 'newCondition' : ''
            })
        })
        return {
                data: tableContent, 
                filter: {
                    format: filterFormat.sort(), 
                    region: filterRegion.sort(), 
                    city: filterCity.sort(), 
                    store: filterStore.sort(), 
                    waresGroup: filterWaresGroup.sort(), 
                    producer: filterProducer.sort(), 
                    sending: filterSending.sort()
                } as ITableScheduleConditionsFilters}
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
        const content = getTableConditionsContent(checkResult.data)
        setTableConditionsContent(content.data)
        setTableConditionsFilters(content.filter)
        setLoadingConditions(false)
    }, [scheduleConditionsResponse])

    const onTableChange = (pagination:any, filters:any) => {
        setTableConditionsFiltersValue({
            format: filters.arrFormats, 
            region: filters.arrRegions, 
            city: filters.arrCities, 
            store: filters.arrStores, 
            waresGroup: filters.waresGroups, 
            producer: filters.producers, 
            sending: filters.sendingValue
        })
    }

    return (
        <TableScheduleConditions
            tableContent={tableConditionsContent}
            loading={loadingConditions}
            editScheduleDelivery={props.editScheduleDelivery}
            cancelScheduleDelivery={props.cancelScheduleDelivery}
            scroll={scroll}
            tableConditionsFilters={tableConditionsFilters}
            tableConditionsFiltersValue={tableConditionsFiltersValue}
            onTableChange={onTableChange}
        />
    )
}
