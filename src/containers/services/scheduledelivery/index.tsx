import React, { useState, useEffect, Fragment } from 'react'
import { Spin, Popover, Tabs} from 'antd'
import TableScheduleForm from 'components/services/scheduledelivery/body'
import TableScheduleConditions from 'components/services/scheduledelivery/body/scheduleConditions'
import PageHeaderScheduleDeliveryContainer from './header'
import { IRootState } from 'redux/reducers/state'
import { IScheduleDeliveryWaresGroup, ScheduleTableContentApiType, 
    IScheduleDeliveryComm,ScheduleTableConditionsContentApiType, AvailableShops, ScheduleTableConditionsContentType, IScheduleDeliveryPropsData } from 'types'
import './styles.css'
import { useDispatch, useSelector } from 'react-redux'
import { useFetch } from 'hooks'
import { checkFetchResponse, openNotification } from 'modules/common'
import ParamsScheduleDeliveryContainer from './params'
import { SCHEDULE_DELIVERY_TABLE, SCHEDULE_CONDITIONS_TABLE } from 'modules/endpoints'
import { scheduleDeliveryActions } from 'redux/actions'
import moment from 'moment'
const { TabPane } = Tabs;
export const ScheduleDeliveryContainer: React.FC = () => {
    const dispatch = useDispatch()   
    const currentSupplier = useSelector(
        (state: IRootState) => state.user.currentSupplier
    )
    const user = useSelector(
        (state: IRootState) => state.user
    )
    const [parametersVisible, setParametersVisible] = useState(false)
    const [tableContent, setTableContent] = useState([])
    const [tableConditionsContent, setTableConditionsContent] = useState([])
    const period = useSelector(
        (state: IRootState) => state.schedule.period
        )
    const stateSchedule = useSelector(
        (state: IRootState) => state.schedule
        )
    const [searchText, setSearchText] = useState('')
    const [searchedColumn, setSearchedColumn] = useState('')
    const [columnsAdd, setColumnsAdd] = useState([])

    const [formatsParamsValue, setFormatsParamsValue] = useState(false)
    const [citiesParamsValue, setCitiesParamsValue] = useState(false)
    // const [citiesParamsValue, setCitiesParamsValue] = useState(stateSchedule.availableCities.map((param) => (param.id)))
    const [loading, setLoading] = useState(false);
    const [loadingConditions, setLoadingConditions] = useState(false);
  
    const {
        response: scheduleCommResponse,
        performFetch: scheduleCommPerformFetch,
    } = useFetch(SCHEDULE_DELIVERY_TABLE)
  
    const {
        response: scheduleConditionsResponse,
        performFetch: scheduleConditionsPerformFetch,
    } = useFetch(SCHEDULE_CONDITIONS_TABLE)

    useEffect(() => {
        refreshTableScheduleCommon()
        refreshTableScheduleConditions()
    }, [currentSupplier.id, period, stateSchedule.checkShops])


    useEffect(() => {
        dispatch(
            scheduleDeliveryActions.getFilterShops(({formats: formatsParamsValue, cities: citiesParamsValue}))
        )
    }, [formatsParamsValue, citiesParamsValue, dispatch])

    const refreshTableScheduleCommon = () => {
        if (user.currentSupplier.id !== '' && stateSchedule.checkShops.length > 0 && period.startDate.moment && period.endDate.moment) {
            setLoading(true)
            let t =stateSchedule.checkShops.map((param) => (param.id)).join(',')
            scheduleCommPerformFetch({
                parameters: [user.currentSupplier.id, period.startDate.moment.format('DD.MM.YYYY'), period.endDate.moment.format('DD.MM.YYYY'), t],
            })
        }
    }

    const refreshTableScheduleConditions = () => {
        if (user.currentSupplier.id !== '' && stateSchedule.checkShops.length > 0 && period.startDate.moment && period.endDate.moment) {
            setLoadingConditions(true)
            let t =stateSchedule.checkShops.map((param) => (param.id)).join(',')
            scheduleConditionsPerformFetch({
                parameters: [user.currentSupplier.id, period.startDate.moment.format('DD.MM.YYYY'), period.endDate.moment.format('DD.MM.YYYY'), t],
            })
        }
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
        let columns = []
        var day1 = period.startDate.moment.clone();
        var day2 = period.endDate.moment.clone();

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
        //@ts-ignore
        setColumnsAdd(columns)
    } 

    const getTableContent = (data:ScheduleTableContentApiType[]) => {
        let tableContent: any[] =[]
        // let i=0
        // while(i<10){
        //     i++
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
        // }
            return tableContent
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
                weekendsDelivery: element.weekendsDelivery
            }
            tableContent.push(obj)
        })
        return tableContent
    }

    useEffect(() => {
        const checkResult = checkFetchResponse(scheduleCommResponse)
        if (checkResult.loading) return
        if (checkResult.error) {
            setLoading(false)
            openNotification('error', 'Ошибка', checkResult.message)
            return
        }
        if (checkResult.data === undefined) return
        //@ts-ignore
        setTableContent(getTableContent(checkResult.data))
        getColumnsAdd()
        setLoading(false)
    }, [scheduleCommResponse])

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

    const handleSearch = (
        selectedKeys: string[],
        confirm: () => void,
        dataIndex: string
    ) => {
        confirm()
        setSearchText(selectedKeys[0])
        setSearchedColumn(dataIndex)
    }

    const handleReset = (clearFilters: () => void) => {
        clearFilters()
        setSearchText('')
    }   

    const getHeightSCroll = (idTbl: string) =>{
        let divCom= document.getElementById('div-common')
        let divTbl= document.getElementById(idTbl)
        let yTblHead = 0
        let yDivComm = 0
        if(divTbl){
            yTblHead = divTbl.getElementsByClassName("ant-table-thead")[0].getBoundingClientRect().bottom  
        }  
        if(divCom){
            yDivComm = divCom.getBoundingClientRect().bottom  
        }
        return yDivComm-yTblHead
    }


    return (      
        <Fragment>
                <div id="div-common" className="div-table">
                    <PageHeaderScheduleDeliveryContainer
                        setParametersVisible={setParametersVisible}
                        refreshTableScheduleCommon={refreshTableScheduleCommon}
                        currentSupplier={currentSupplier}
                        period={period}
                        user={user}
                    />                    
                    <ParamsScheduleDeliveryContainer
                        parametersVisible={parametersVisible}
                        setParametersVisible={setParametersVisible}
                        formatsParamsValue={formatsParamsValue}
                        setFormatsParamsValue={setFormatsParamsValue}
                        citiesParamsValue={citiesParamsValue}
                        setCitiesParamsValue={setCitiesParamsValue}
                        period={period}
                        stateSchedule={stateSchedule}
                    />
                    
                    <Tabs defaultActiveKey="1">
                        <TabPane tab="ГРАФИК" key="1">
                            <Spin size="large" spinning={loading} delay={300}>
                                <TableScheduleForm
                                    tableContent={tableContent}
                                    handleSearch={handleSearch}
                                    handleReset={handleReset}
                                    columnsAdd={columnsAdd}
                                    getHeightSCroll={getHeightSCroll}
                                />
                            </Spin>
                        </TabPane>
                        <TabPane tab="УСЛОВИЯ" key="2">
                                <TableScheduleConditions
                                    tableContent={tableConditionsContent}
                                    handleSearch={handleSearch}
                                    handleReset={handleReset}
                                    loading={loadingConditions}
                                    getHeightSCroll={getHeightSCroll}
                                />
                        </TabPane>
                    </Tabs>
                </div>
        </Fragment>
    )
}

