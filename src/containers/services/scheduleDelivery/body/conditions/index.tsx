import { useEffect, useState} from 'react'
import { IAvailableShops, IValue, IScheduleTableConditionsContentApi, IScheduleTableConditionsContent, ITableScheduleCondContainerProps } from 'types'
import {TableScheduleConditions} from 'components/services/scheduleDelivery/body/conditions/scheduleConditions'
import { checkFetchResponse, openNotification } from 'modules/common';
import { SCHEDULE_CONDITIONS_TABLE } from 'modules/endpoints';
import { useFetch } from 'hooks';
import moment from 'moment';
import { getScrollPaginationTable } from 'modules/utils';

export const TableScheduleConditionsContainer: React.FC<ITableScheduleCondContainerProps> = (props) => {
    const [tableConditionsContent, setTableConditionsContent] = useState([])
    const [loadingConditions, setLoadingConditions] = useState(false)
    const [scroll, setScroll] = useState(0)
  
    const {
        response: scheduleConditionsResponse,
        performFetch: scheduleConditionsPerformFetch,
    } = useFetch(SCHEDULE_CONDITIONS_TABLE)

    useEffect(() => {
        refreshTableScheduleConditions()
    }, [props.user.currentSupplier.id, props.stateSchedule.checkShops])
    

    useEffect(() => {
        let scroll = getScrollPaginationTable('conditions-div', 'schedule-conditions-table').scroll
        if (scroll){
            setScroll(scroll)    
        }
    },[tableConditionsContent])

    const refreshTableScheduleConditions = () => {
        if (props.user.currentSupplier.id !== '' && props.stateSchedule.checkShops.length > 0) {
            setLoadingConditions(true)
            let t = props.stateSchedule.checkShops.length !== props.stateSchedule.availableShops.length ? 
                    props.stateSchedule.checkShops.map((param) => (param.id)).join(',') : 'None'
            scheduleConditionsPerformFetch({
                parameters: [props.user.currentSupplier.id, t],
            })
        }
    }

    const getTableConditionsContent = (data:IScheduleTableConditionsContentApi[]) => {
        let tableContent: IScheduleTableConditionsContent[] =[]
        data.forEach((element: IScheduleTableConditionsContentApi, index) => {
            //@ts-ignore
            let arrShops: string[] = []
            let arrCities: string[] = []
            let arrObjCities: IValue[] = []
            let arrFormats: string[] = []
            let arrObjFormats: IValue[] = []
            element.shopList.forEach((d: IAvailableShops) => {
                arrShops.push(d.value);
                if (!arrCities.includes(d.city.value)){
                    arrCities.push(d.city.value);
                    arrObjCities.push(d.city);
                }
                if (!arrFormats.includes(d.format.value)){
                    arrFormats.push(d.format.value);
                    arrObjFormats.push(d.format);
                }
            })            
            let obj = {
                key: index,
                arrShops: arrShops,
                arrCities: arrCities,
                arrFormats: arrFormats,
                waresGroups: element.waresGroups,
                producers: element.producers,
                periodicity: element.periodicity,
                periodicityString: element.periodicity.name,
                weekendsOrder: element.weekendsOrder,
                timeOrder: element.timeOrder !=='' ? moment(element.timeOrder, 'HH:mm:ss').format('HH:mm') : '',
                sending: element.sending,
                sendingValue: element.sending.value,
                // countDaysDelivery: element.countDaysDelivery,
                // dayDelivery: element.dayDelivery,
                weekendsDelivery: element.weekendsDelivery,
                tempMode: element.tempMode,
                arrObjCities: arrObjCities,
                arrObjFormats: arrObjFormats,
                shopList: element.shopList,
                // orderDays: element.orderDays,
                isCommon: element.isCommon,
                deliveryDays: element.deliveryDays ? element.deliveryDays : []
                // periodicityValue: element.periodicityValue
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

    return (        
            <TableScheduleConditions
                tableContent={tableConditionsContent}
                loading={loadingConditions}
                getColumnSearchProps={props.getColumnSearchProps}
                editScheduleDelivery={props.editScheduleDelivery}
                scroll={scroll}
            />
    )
}

