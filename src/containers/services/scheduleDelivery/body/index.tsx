import { useEffect, useState} from 'react'
import { Button, Input, message, Space, Tabs} from 'antd'
import { SearchOutlined } from '@ant-design/icons'
import {  IScheduleApplicationSendApi, IScheduleDeliveryDays, IScheduleInitialModalContent, IScheduleTableConditionsContent, ITabsScheduleDeliveryContainerProps } from 'types'
import { TableScheduleFormContainer } from 'containers/services/scheduleDelivery/body/common'
import { TableScheduleConditionsContainer } from 'containers/services/scheduleDelivery/body/conditions'
import { ScheduleApplicationContainer } from 'containers/services/scheduleDelivery/body/applications'
import { ModalChangeApplicationContainer } from 'containers/services/scheduleDelivery/body/upsertApplication'
import moment from 'moment'
import { SCHEDULE_APPLICATION_SEND } from 'modules/endpoints'
import { useFetch } from 'hooks'
import { checkFetchResponse } from 'modules/common'
const { TabPane } = Tabs;


export const TabsScheduleDeliveryContainer: React.FC<ITabsScheduleDeliveryContainerProps> = (props) => {
    // const [searchText, setSearchText] = useState('')
    // const [searchedColumn, setSearchedColumn] = useState('') 
    const [visibleModalChg, setVisibleModalChg] = useState(false)      
    const [initialModalValue, setInitialModalValue] = useState(null as IScheduleInitialModalContent | null)   
    const [newModalValue, setNewModalValue] = useState(null as IScheduleInitialModalContent | null)   
    const [commonModalMode, setCommonModalMode] = useState(false)   
    const [title, setTitle] = useState('') 
    const [scroll, setScroll] = useState(0)  
    const [sdApplicationIdUpdateTbl, setSdApplicationIdUpdateTbl] = useState('') 
    const [sdApplicationId, setSdApplicationId] = useState('') 
    

    useEffect(()=> {
        if (!visibleModalChg && (initialModalValue || newModalValue)){
            setInitialModalValue(null)
            setNewModalValue(null)
            setSdApplicationId('')
        }
    }, [initialModalValue, newModalValue, visibleModalChg])      

    
    useEffect(() => {
        setScroll(getHeightSCroll())
    }, [])


    const handleSearch = (
        selectedKeys: string[],
        confirm: () => void,
        dataIndex: string
    ) => {
        confirm()
        // setSearchText(selectedKeys[0])
        // setSearchedColumn(dataIndex)
    }

    const handleReset = (
        clearFilters: () => void,
        confirm: () => void) => {
        clearFilters()
        confirm()
        // setSearchText('')
    }   

    const getHeightSCroll = () =>{
        let divCom= document.getElementById('div-common')
        let yDivComm = 0 
        let yDivNav = 0 
        let yDivHead = 0 
        if(divCom){
            yDivComm = divCom.getBoundingClientRect().height  
            let divNav= divCom.getElementsByClassName('ant-tabs-nav')[0]
            if (divNav)
                yDivNav= divNav.getBoundingClientRect().height 
            
            let divHead= divCom.getElementsByClassName('schedule-page-header')[0]
            if (divHead){
                yDivHead= divHead.getBoundingClientRect().height 
            }
        }
        return yDivComm-yDivNav-yDivHead
    }

    let searchInput: any

    const getColumnSearchProps = (dataIndex: string, title: string) => ({
        // @ts-ignore
        filterDropdown: ({
            // @ts-ignore
            setSelectedKeys,
            // @ts-ignore
            selectedKeys,
            // @ts-ignore
            confirm,
            // @ts-ignore
            clearFilters,
        }) => (
            <div className="div-search">
                <Input
                    className="input-search"
                    ref={(node) => {
                        searchInput = node
                    }}
                    placeholder={`Поиск ${title}`}
                    value={selectedKeys[0]}
                    onChange={(e) =>
                        setSelectedKeys(e.target.value ? [e.target.value] : [])
                    }
                    onPressEnter={() =>
                        handleSearch(selectedKeys, confirm, dataIndex)
                    }
                />
                <Space>
                    <Button
                        className="button-search"
                        type="primary"
                        onClick={() =>
                            handleSearch(selectedKeys, confirm, dataIndex)
                        }
                        icon={<SearchOutlined />}
                        size="small"
                    >
                        Поиск
                    </Button>
                    <Button
                        className="button-search"
                        onClick={() => handleReset(clearFilters, confirm)}
                        size="small"
                    >
                        Сбросить
                    </Button>
                </Space>
            </div>
        ),
        filterIcon: (filtered: boolean) => (
            <SearchOutlined
                className={filtered ? 'search-outlined' : undefined}
            />
        ),
        //@ts-ignore
        onFilter: (value: string, record: any) =>
            record[dataIndex]
                ? record[dataIndex]
                      .toString()
                      .toLowerCase()
                      .includes(value.toLowerCase())
                : '',
        onFilterDropdownVisibleChange: (visible: boolean) => {
            if (visible) {
                setTimeout(() => searchInput.select(), 100)
            }
        },
    })

    const editScheduleDelivery = (row:IScheduleTableConditionsContent, isCommon: boolean) => {
        let orderDays = {};
        // row.deliveryDays = [{day: 'Пн', orderDays: 3}, {day: 'Вт', orderDays: 2}]
        row.deliveryDays.map((p: IScheduleDeliveryDays)=> (//@ts-ignore
             orderDays[p.day]= p.orderDays))

        
        setInitialModalValue({
            //@ts-ignore
            formats: row.arrObjFormats.map((param) => (param.id)),
            cities: row.arrObjCities.map((param) => (param.id)),
            shops: row.shopList.map((param) => (param.id)),
            waresGroups: row.waresGroups.map((param) => (param.id)),
            producers: row.producers.map((param) => (param.id)),
            tempMode: row.tempMode.map((param) => (param.id)),
            periodicity: row.periodicity.value,
            sending: row.sending.id,
            weekendsOrder: row.weekendsOrder !== '' ? row.weekendsOrder.split(', ') : [],
            timeOrder: row.timeOrder !== '' ? moment(row.timeOrder, 'HH:mm') : null,
            orderDays: orderDays,
            dayDelivery: row.deliveryDays.map((p: IScheduleDeliveryDays)=> (p.day)),
            weekendsDelivery: row.weekendsDelivery !== '' ? row.weekendsDelivery.split(', ') : [],
            deliveryDays: row.deliveryDays,
        } as IScheduleInitialModalContent)
        setCommonModalMode(isCommon)
        setVisibleModalChg(true)
        setTitle('Редактирование условий поставки')
    }

    
    const {
        response: sendScheduleApplicationResponse,
        performFetch: sendScheduleApplicationPerformFetch,
    } = useFetch(SCHEDULE_APPLICATION_SEND)
    
    useEffect(() => {
        const checkResult = checkFetchResponse(sendScheduleApplicationResponse)
        if (checkResult.loading) return
        if (checkResult.error) {
            // openNotification('error', 'Ошибка', checkResult.message)
            message.error('Ошибка при отправлении на согласование заявки на изменение графика: ' + checkResult.message, 4)
            return
        }
        if (checkResult.data === undefined) return
        
        setSdApplicationIdUpdateTbl(checkResult.data.id)
        message.success('Заявка отправлена на согласование!', 4)
    }, [sendScheduleApplicationResponse])
    

    const sendSheduleApplication = (sdApplicationId: string) => {
        sendScheduleApplicationPerformFetch({
            parameters: [],
            data: {
                app: {
                    sdApplicationId: sdApplicationId,
                    userUuid: props.user.uuid

                } as IScheduleApplicationSendApi,
            },
        })
    }


    return (        
            <Tabs defaultActiveKey={props.activeTab} onChange={(key: string)=> {props.setActiveTab(key)}}>
                <TabPane tab="ГРАФИК" key="schedule">
                    <div style={{ maxHeight:scroll, overflowY: "auto", overflowX: "hidden" }}>
                    <TableScheduleFormContainer
                        getColumnSearchProps={getColumnSearchProps}
                        period={props.period}
                        user={props.user}
                        stateSchedule={props.stateSchedule}
                    />
                    </div>
                </TabPane>
                <TabPane tab="УСЛОВИЯ" key="conditions">
                    <div className='conditions-div' style={{ height: scroll}}>
                    <TableScheduleConditionsContainer
                        getColumnSearchProps={getColumnSearchProps}
                        user={props.user}
                        stateSchedule={props.stateSchedule}
                        editScheduleDelivery={editScheduleDelivery}
                    />
                    </div>
                </TabPane>
                <TabPane tab="ЗАЯВКИ" key="applications">
                    <div style={{ maxHeight: scroll, overflowY: "auto", overflowX: "hidden" }}>
                    <ScheduleApplicationContainer
                        getColumnSearchProps={getColumnSearchProps}
                        period={props.period}
                        currentSupplier={props.currentSupplier}
                        user={props.user}
                        stateSchedule={props.stateSchedule}
                        visibleModalChg={visibleModalChg}
                        setVisibleModalChg={setVisibleModalChg}
                        setCommonModalMode={setCommonModalMode}
                        initialModalValue={initialModalValue}
                        setInitialModalValue={setInitialModalValue}
                        newModalValue={newModalValue}
                        setNewModalValue={setNewModalValue}
                        setTitle={setTitle}
                        sendSheduleApplication={sendSheduleApplication}
                        sdApplicationIdUpdateTbl={sdApplicationIdUpdateTbl}
                        setSdApplicationIdUpdateTbl={setSdApplicationIdUpdateTbl}
                        setSdApplicationId={setSdApplicationId}
                
                    />
                    </div>
                </TabPane>
                <ModalChangeApplicationContainer 
                    visible={visibleModalChg}
                    setVisible={setVisibleModalChg}
                    stateSchedule={props.stateSchedule}
                    commonModalMode={commonModalMode}
                    currentSupplier={props.user.currentSupplier}
                    initialModalValue={initialModalValue}
                    newModalValue={newModalValue}
                    title={title}
                    sendSheduleApplication={sendSheduleApplication}
                    setSdApplicationIdUpdateTbl={setSdApplicationIdUpdateTbl}
                    sdApplicationId={sdApplicationId}
                />
            </Tabs>
    )
}