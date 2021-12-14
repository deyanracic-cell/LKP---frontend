import { Fragment, useEffect, useState} from 'react'
import { Popover, Radio} from 'antd'
import TableScheduleForm from 'components/services/scheduledelivery/body/common'
import {  IScheduleDeliveryComm, IScheduleDeliveryPropsData, IScheduleDeliveryWaresGroup, 
    mapPeriodsSchedule, PeriodsSchedule, ScheduleTableContentApiType, TableScheduleFormContainerPropsType } from 'types'
import moment from 'moment'
import { useDispatch } from 'react-redux'
import { scheduleDeliveryActions } from 'redux/actions'
import { SCHEDULE_DELIVERY_TABLE } from 'modules/endpoints'
import { useFetch } from 'hooks'
import { checkFetchResponse, openNotification } from 'modules/common'
export function TableScheduleFormContainer (
    props: TableScheduleFormContainerPropsType
    ) {
    
    const dispatch = useDispatch()
    const [selectedTags, setSelectedTags] = useState(PeriodsSchedule.week)
    const [columnsAdd, setColumnsAdd] = useState([])
    const [scroll, setScroll] = useState(0)
    const [tableContent, setTableContent] = useState([])
    const [loadingComm, setLoadingComm] = useState(false)
    
    const {
        response: scheduleCommResponse,
        performFetch: scheduleCommPerformFetch,
    } = useFetch(SCHEDULE_DELIVERY_TABLE)

    useEffect(() => {
        refreshTableScheduleCommon()
    }, [props.user.currentSupplier.id, props.period, props.stateSchedule.checkShops])

    const refreshTableScheduleCommon = () => {
        if (props.user.currentSupplier.id !== '' && props.stateSchedule.checkShops.length > 0 && props.period.startDate.moment && props.period.endDate.moment) {
            setLoadingComm(true)
            let t =props.stateSchedule.checkShops.map((param) => (param.id)).join(',')
            scheduleCommPerformFetch({
                parameters: [props.user.currentSupplier.id, props.period.startDate.moment.format('DD.MM.YYYY'), props.period.endDate.moment.format('DD.MM.YYYY'), t],
            })
        }
    }
 
    const getTableContent = (data:ScheduleTableContentApiType[]) => {
        let tableContent: any[] =[]
        data.forEach((element: ScheduleTableContentApiType) => {
            //@ts-ignore
            let obj = {
                key: element.id,
                shop: element.value,
            }
            element.scheduleDelivery.forEach((d: IScheduleDeliveryComm) => {
                //@ts-ignore
                    obj[d.date] = d
            })
            tableContent.push(obj)
        })
        return tableContent
    }

   
    useEffect(() => {
        const checkResult = checkFetchResponse(scheduleCommResponse)
        if (checkResult.loading) return
        if (checkResult.error) {
            setLoadingComm(false)
            openNotification('error', 'Ошибка', checkResult.message)
            return
        }
        if (checkResult.data === undefined) return
        //@ts-ignore
        setTableContent(getTableContent(checkResult.data))
        getColumnsAdd()
        setLoadingComm(false)
    }, [scheduleCommResponse])


    // useEffect(() => {
    //     getColumnsAdd()
    // }, [props.tableContent])
    
    useEffect(() => {
        let hgScroll = props.getHeightSCroll('schedule-table')       
        setScroll(hgScroll)
    })

    const handleChangeTagsPeriod = (e:any) => {
    //@ts-ignore
        setSelectedTags(e.target.value)  
        dispatch(
            scheduleDeliveryActions.setPeriod((mapPeriodsSchedule().get(e.target.value)))
        )
    }

    const getPopover = (arr:IScheduleDeliveryPropsData[]) =>{
        let frf= <div style={{maxHeight:500, overflowY:'auto'}}>
            {arr.map(function(el: IScheduleDeliveryPropsData)
                {
                    let momentDate= moment(el.dateOrder, 'YYYY-MM-DD').format('DD.MM')
                    let props = <Fragment><b>Заказ {momentDate} до {el.timeOrder}</b><br/>
                    <u>Способ отправки:</u> {el.sending}<br/>
                    <u>Товарные группы: </u><br/>
                    {el.waresGroups.map((wg: IScheduleDeliveryWaresGroup) =>(<span>{wg.value} <br/></span>))}
                    <u>Производители: </u><br/>
                    {el.producers.map((pr) =>(<span>{pr.value} <br/></span>))}
                    </Fragment>
                    return props
                }
            )}
        </div>
        return frf     
    }

    const getWeekDay = (num: number) => {
        switch (num){
            case 1:
                return 'Пн'
            case 2:
                return 'Вт'
            case 3:
                return 'Ср'
            case 4:
                return 'Чт'
            case 5:
                return 'Пт'
            case 6:
                return 'Сб'
            case 7:
                return 'Вс'
        }
    }
    

    const getColumnsAdd = () => {
        let columns :any = []
        var day1 = props.period.startDate.moment.clone();
        var day2 = props.period.endDate.moment.clone();
        
        const options :any = []
        mapPeriodsSchedule().forEach((value, key) => {             
            options.push({label: key.toUpperCase(), value: key})
        })
        while(day1 <= day2){
            columns.push(
                {
                    title: day1.format('DD.MM'),
                    className: "head-dt",
                    align: 'center',
                    children: [
                        {
                            title: getWeekDay(day1.isoWeekday())?.toUpperCase(),
                            dataIndex: day1.format('YYYY-MM-DD'),
                            align: 'center',
                            className: 'schedule-datetd',
                            width: 50,
                            render: (row:IScheduleDeliveryComm) => {
                                if (row){    
                                    let content = getPopover(row.propsData)
                                    return<Popover content={content} title="Условия доставки">
                                      <div className="schedule-td"></div>
                                    </Popover>
                                }
                            }
                        }
                    ],
                    // responsive: ['xs'],
                })
            day1.add(1, 'day');
        }
        let header = [{
            title:  <Radio.Group
                    className="ant-page-header-heading-title"
                    options={options}
                    onChange={handleChangeTagsPeriod}
                    value={selectedTags}
                    optionType="button"
                    />,
            className: "head-dt",
            align: 'center',
            children: columns
        }]
        //@ts-ignore
        setColumnsAdd(header)
    }

    return (        
            <TableScheduleForm
                tableContent={tableContent}
                columnsAdd={columnsAdd}
                getHeightSCroll={props.getHeightSCroll}
                loading={loadingComm}
                getColumnSearchProps={props.getColumnSearchProps}
                scroll={scroll}
            />
    )
}

