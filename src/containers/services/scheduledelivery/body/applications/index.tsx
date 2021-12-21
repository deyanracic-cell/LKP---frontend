import { useEffect, useState, useRef, Fragment } from 'react'
import {DateType, ScheduleApplicationContainerPropsType, ScheduleTableApplicationContentApiType, ScheduleTableApplicationType } from 'types'
import TableScheduleApplication from 'components/services/scheduledelivery/body/applications'
import { checkFetchResponse, openNotification } from 'modules/common';
import { SCHEDULE_APPLICATIONS_FROM, SCHEDULE_APPLICATIONS_STATUS, SCHEDULE_APPLICATIONS_TABLE } from 'modules/endpoints';
import { useFetch } from 'hooks';
import moment from 'moment';
import { ModalChangeApplicationContainer } from '../upsertApplication';
export function ScheduleApplicationContainer (
    props: ScheduleApplicationContainerPropsType
    ) {
    const [scroll, setScroll] = useState(0)
    const [loading, setLoading] = useState(false)
    const [appStatuses, setAppStatuses] = useState([])
    const [appFrom, setAppFrom] = useState([])
    const [tableContent, setTableContent] = useState([])
    const [statusParamsValue, setStatusParamsValue] = useState("None")
    const [fromParamsValue, setFromParamsValue] = useState("None")
    const initialDate = {start: {
                            moment: moment().add(-1, 'month'),
                            dateString: moment().add(-1, 'month').format('DD-MM-YYYY'),
                        } as DateType,
                        end: {
                            moment: moment(),
                            dateString: moment().format('DD-MM-YYYY'),
                        } as DateType}

    const [newStartDate, setNewStartDate] = useState(initialDate.start)
    const [newEndDate, setNewEndDate] = useState(initialDate.end)
    
    const timer = useRef(null);  
    const [spinDate, setSpinDate] = useState(true)    
    const [spinStatus, setSpinStatus] = useState(true) 
    const [spinFrom, setSpinFrom] = useState(true) 
    const [visibleModalChg, setVisibleModalChg] = useState(false) 
    const [commonModalMode, setCommonModalMode] = useState(false) 
  
    const {
        response: scheduleApplicationsResponse,
        performFetch: scheduleApplicationsPerformFetch,
    } = useFetch(SCHEDULE_APPLICATIONS_TABLE)
  
    const {
        response: scheduleApplicationsStatusResponse,
        performFetch: scheduleApplicationsStatusPerformFetch,
    } = useFetch(SCHEDULE_APPLICATIONS_STATUS)
  
    const {
        response: scheduleApplicationsFromResponse,
        performFetch: scheduleApplicationsFromPerformFetch,
    } = useFetch(SCHEDULE_APPLICATIONS_FROM)
    
    useEffect(() => {
        let hgScroll = props.getHeightSCroll('application-table')       
        setScroll(hgScroll)
    })
    
    useEffect(() => {
        scheduleApplicationsStatusPerformFetch()
        scheduleApplicationsFromPerformFetch({parameters: [props.user.currentSupplier.id]})
    }, [scheduleApplicationsStatusPerformFetch, scheduleApplicationsFromPerformFetch, props.user.currentSupplier.id])

    useEffect(() => {
        const checkResult = checkFetchResponse(scheduleApplicationsStatusResponse)
        if (checkResult.loading) return
        if (checkResult.error) {
            setLoading(false)
            openNotification('error', 'Ошибка', checkResult.message)
            return
        }
        if (checkResult.data === undefined) return
        //@ts-ignore
        setAppStatuses(checkResult.data)
        setLoading(false)
    }, [scheduleApplicationsStatusResponse])

    useEffect(() => {
        const checkResult = checkFetchResponse(scheduleApplicationsFromResponse)
        if (checkResult.loading) return
        if (checkResult.error) {
            setLoading(false)
            openNotification('error', 'Ошибка', checkResult.message)
            return
        }
        if (checkResult.data === undefined) return
        //@ts-ignore
        setAppFrom(checkResult.data)
        setLoading(false)
    }, [scheduleApplicationsFromResponse])

    useEffect(() => {
        if (timer.current) {
            //@ts-ignore
            clearTimeout(timer.current);
        }
        //@ts-ignore
        timer.current = setTimeout(() => {
            refreshTableScheduleApplications()
        }, 5000);
        //@ts-ignore
        return () => clearTimeout(timer.current);

    }, [props.currentSupplier.id, newStartDate, newEndDate, props.stateSchedule.checkShops, statusParamsValue, fromParamsValue])

    useEffect(() => {        
        setSpinDate(true)     
        setSpinStatus(true)     
        setSpinFrom(true)
    }, [props.stateSchedule.checkShops])
    
    const refreshTableScheduleApplications = () => {        
        setSpinDate(false)     
        setSpinStatus(false)     
        setSpinFrom(false)
        if (props.user.currentSupplier.id !== '' && props.stateSchedule.checkShops.length > 0 ) {
            setLoading(true)
            scheduleApplicationsPerformFetch({
                parameters: [props.user.currentSupplier.id, 
                             newStartDate.moment.format('DD.MM.YYYY'), newEndDate.moment.format('DD.MM.YYYY'), 
                             props.stateSchedule.checkShops.map((param) => (param.id)).join(','),
                             statusParamsValue, fromParamsValue
                            ],
            })
        }
    }

    const statusClass = (code: string) =>{
        switch (code){
            case '0':
                return 'expects'
            case '1':
                return 'in-work'
            case '2':
                return 'ok'
            case '3':
                return 'error'
            default:
                return ''
        }
    }
    

    const getTableContent = (data:ScheduleTableApplicationContentApiType[]) => {
        let tableContent: ScheduleTableApplicationType[] =[]
        data.forEach((element: ScheduleTableApplicationContentApiType, index) => {           
            let obj = {
                key: index,
                name: element.name,
                date: moment(element.date).format("DD.MM.YY"),
                status: {value: element.status.value, class: statusClass(element.status.id)},
                fromName: element.fromName.value,
                comment: element.comment,
                statusClass: statusClass(element.status.id)
            }
            tableContent.push(obj)
        })
        return tableContent
    }

    useEffect(() => {
        const checkResult = checkFetchResponse(scheduleApplicationsResponse)
        if (checkResult.loading) return
        if (checkResult.error) {
            setLoading(false)
            openNotification('error', 'Ошибка', checkResult.message)
            return
        }
        if (checkResult.data === undefined) return
        //@ts-ignore
        setTableContent(getTableContent(checkResult.data))
        setLoading(false)
    }, [scheduleApplicationsResponse])

    const datePickerOnChangeHandler = (date: any, dateString: string[]) => {
        if (date === null) {
            setNewStartDate(initialDate.start)
            setNewEndDate(initialDate.end)
        } else {
            setNewStartDate({ moment: date[0], dateString: dateString[0] })
            setNewEndDate({ moment: date[1], dateString: dateString[1] })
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

    return (
        <Fragment>  
            <TableScheduleApplication
                tableContent={tableContent}
                getHeightSCroll={props.getHeightSCroll}
                loading={loading}
                getColumnSearchProps={props.getColumnSearchProps}
                scroll={scroll}
                newStartDate={newStartDate}
                newEndDate={newEndDate}
                datePickerOnChangeHandler={datePickerOnChangeHandler}
                appStatuses={appStatuses}
                appFrom={appFrom}
                statusParamsValue={statusParamsValue}
                statusOnChange={statusOnChange}
                fromParamsValue={fromParamsValue}
                fromOnChange={fromOnChange}
                spinDate={spinDate}
                spinStatus={spinStatus}
                spinFrom={spinFrom}
                setVisible={setVisibleModalChg}
                setCommonModalMode={setCommonModalMode}
            />
            <ModalChangeApplicationContainer 
                visible={visibleModalChg}
                setVisible={setVisibleModalChg}
                stateSchedule={props.stateSchedule}
                commonModalMode={commonModalMode}
                currentSupplier={props.user.currentSupplier}
            />
        </Fragment>      
    )
}

