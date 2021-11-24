import React, { useState, useEffect, Fragment } from 'react'
import { Spin, Popover} from 'antd'
import TableScheduleForm from 'components/services/scheduledelivery/body'
import PageHeaderScheduleDeliveryContainer from './header'
import { IRootState } from 'redux/reducers/state'
import { IScheduleDeliveryWaresGroup, ScheduleTableContentApiType, IScheduleDeliveryComm } from 'types'
import './styles.css'
import { useDispatch, useSelector } from 'react-redux'
import { useFetch } from 'hooks'
import { checkFetchResponse, openNotification } from 'modules/common'
import ParamsScheduleDeliveryContainer from './params'
import { SCHEDULE_DELIVERY_TABLE } from 'modules/endpoints'
import { scheduleDeliveryActions } from 'redux/actions'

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
  
    const {
        response: scheduleCommResponse,
        performFetch: scheduleCommPerformFetch,
    } = useFetch(SCHEDULE_DELIVERY_TABLE)

    useEffect(() => {
        refreshTableContent()
    }, [currentSupplier.id, period, stateSchedule.checkShops])


    useEffect(() => {
        dispatch(
            scheduleDeliveryActions.getFilterShops(({formats: formatsParamsValue, cities: citiesParamsValue}))
        )
    }, [formatsParamsValue, citiesParamsValue, dispatch])

    const refreshTableContent = () => {
        if (user.currentSupplier.id !== '' && stateSchedule.checkShops.length > 0 && period.startDate.moment && period.endDate.moment) {
            setLoading(true)
            let t =stateSchedule.checkShops.map((param) => (param.id)).join(',')
            scheduleCommPerformFetch({
                parameters: [user.currentSupplier.id, period.startDate.moment.format('DD.MM.YYYY'), period.endDate.moment.format('DD.MM.YYYY'), t],
            })
        }
    }

    const getPopover = (arrWG:IScheduleDeliveryWaresGroup[]) =>{
        let frf= <div>
            {arrWG.map((el: IScheduleDeliveryWaresGroup) => (
                <p>{el.value}</p>
            ))}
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
                    align: 'center',
                    children: [
                        {
                            title: getWeekDay(day1.isoWeekday())?.toUpperCase(),
                            dataIndex: day1.format('YYYY-MM-DD'),
                            align: 'center',
                            className: 'schedule-datetd',
                            width: 70,
                            render: (row:IScheduleDeliveryComm) => {
                                if (row){    
                                    let content = getPopover(row.waresGroups)
                                    return<Popover content={content} title="Товарные группы">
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

    const getTableContent = (data:any[]) => {
        let tableContent: any[] =[]
        data.forEach((element: ScheduleTableContentApiType) => {
            //@ts-ignore
            let obj = {
                key: element.id,
                shop: element.value,
            }
            element.scheduleDelivery.forEach((d: IScheduleDeliveryComm) => {
                if (d.activity === true){
                //@ts-ignore
                    obj[d.date] = d
                }
            })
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


    return (      
        <Fragment >
            <Spin size="large" spinning={loading} delay={300}>
                <div className="div-table">
                    <PageHeaderScheduleDeliveryContainer
                        setParametersVisible={setParametersVisible}
                        refreshTableContent={refreshTableContent}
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
                    <TableScheduleForm
                        tableContent={tableContent}
                        handleSearch={handleSearch}
                        handleReset={handleReset}
                        columnsAdd={columnsAdd}
                    />
                </div>
            </Spin>
        </Fragment>
    )
}

