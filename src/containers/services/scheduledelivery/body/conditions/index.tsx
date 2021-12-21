import { useEffect, useState} from 'react'
import { AvailableShops, ScheduleTableConditionsContentApiType, ScheduleTableConditionsContentType, TableScheduleCondContainerPropsType } from 'types'
import TableScheduleConditions from 'components/services/scheduledelivery/body/conditions/scheduleConditions'
import { checkFetchResponse, openNotification } from 'modules/common';
import { SCHEDULE_CONDITIONS_TABLE } from 'modules/endpoints';
import { useFetch } from 'hooks';
export function TableScheduleConditionsContainer (
    props: TableScheduleCondContainerPropsType
    ) {
    const [scroll, setScroll] = useState(0);
    const [tableConditionsContent, setTableConditionsContent] = useState([])
    const [loadingConditions, setLoadingConditions] = useState(false)
  
    const {
        response: scheduleConditionsResponse,
        performFetch: scheduleConditionsPerformFetch,
    } = useFetch(SCHEDULE_CONDITIONS_TABLE)

    useEffect(() => {
        refreshTableScheduleConditions()
    }, [props.user.currentSupplier.id, props.stateSchedule.checkShops])

    const refreshTableScheduleConditions = () => {
        if (props.user.currentSupplier.id !== '' && props.stateSchedule.checkShops.length > 0) {
            setLoadingConditions(true)
            let t =props.stateSchedule.checkShops.map((param) => (param.id)).join(',')
            scheduleConditionsPerformFetch({
                parameters: [props.user.currentSupplier.id, t],
            })
        }
    }

    const getTableConditionsContent = (data:ScheduleTableConditionsContentApiType[]) => {
        let tableContent: ScheduleTableConditionsContentType[] =[]
        data.forEach((element: ScheduleTableConditionsContentApiType, index) => {
            //@ts-ignore
            let arrShops: string[] = []
            let arrCities: string[] = []
            let arrFormats: string[] = []
            element.shopList.forEach((d: AvailableShops) => {
                arrShops.push(d.value);
                if (!arrCities.includes(d.city.value)){
                    arrCities.push(d.city.value);
                }
                if (!arrFormats.includes(d.format.value)){
                    arrFormats.push(d.format.value);
                }
            })            
            let obj = {
                key: index,
                arrShops: arrShops,
                arrCities: arrCities,
                arrFormats: arrFormats,
                waresGroups: element.waresGroups,
                producers: element.producers.map((p)=> p.value),
                periodicity: element.periodicity,
                weekendsOrder: element.weekendsOrder,
                timeOrder: element.timeOrder,
                sending: element.sending,
                countDaysDelivery: element.countDaysDelivery,
                dayDelivery: element.dayDelivery,
                weekendsDelivery: element.weekendsDelivery,
                tempMode: element.tempMode.map((p)=> p.value)
            }
            tableContent.push(obj)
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

    useEffect(() => {
        let hgScroll = props.getHeightSCroll('schedule-conditions-table')  
        setScroll(hgScroll)
    })

    return (        
            <TableScheduleConditions
                tableContent={tableConditionsContent}
                getHeightSCroll={props.getHeightSCroll}
                loading={loadingConditions}
                getColumnSearchProps={props.getColumnSearchProps}
                scroll={scroll}
            />
    )
}

