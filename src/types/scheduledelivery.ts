import { FormInstance } from 'antd'
import { DateType, ISupplier, IUser } from 'types'
import moment, { Moment } from 'moment'

export interface ICity {
    id: string
    value: string
}

export interface IFormat {
    id: string
    value: string
}

export type AvailableShops = {
    id: string
    value: string
    city: ICity
    format: IFormat
}

export type PeriodScheduleType = {
    startDate: DateType
    endDate: DateType
}

export interface IScheduleDelivery {
    period: PeriodScheduleType
    availableShops: AvailableShops[]
    availableCities: ICity[]
    availableFormats: IFormat[]
    filterShops: AvailableShops[]
    checkShops: AvailableShops[]
    availableProducers: IScheduleDeliveryProducer[]
    availableWaresGroups: IScheduleDeliveryWaresGroup[]
    availableTempModes: IScheduleDeliveryTempMode[]
    loading: boolean
}


export type PageHeaderScheduleDeliveryFormPropsType = {
    setParametersVisible: (visible: boolean) => void
    refreshTbls: () => void
    user: IUser
    stateSchedule: IScheduleDelivery  
    handleClickExcel: (e: any) => void
}

export type PageHeaderScheduleDeliveryContainerPropsType = {
    setParametersVisible: (visible: boolean) => void
    refreshTbls: () => void
    currentSupplier: ISupplier
    // status: StatusType
    period: PeriodScheduleType
    user: IUser
    stateSchedule: IScheduleDelivery  
    activeTab: string
}

export type ParamsScheduleDeliveryContainerPropsType = {
    parametersVisible: boolean
    setParametersVisible: (visible: boolean) => void
    period: PeriodScheduleType
    stateSchedule: IScheduleDelivery                        
    formatsParamsValue: any
    setFormatsParamsValue: (value: any) => void
    citiesParamsValue: any
    setCitiesParamsValue: (value: any) => void
}
export type TabsScheduleDeliveryContainerPropsType = {
    period: PeriodScheduleType
    currentSupplier: ISupplier
    user: IUser
    stateSchedule: IScheduleDelivery  
    activeTab: string
    setActiveTab: (activeTab: string) => void
}

export type ParamsScheduleDeliveryFormPropsType = {
    form: FormInstance<any>
    parametersVisible: boolean
    setParametersVisible: (visible: boolean) => void
    applyParameters: () => void
    setDefaultParameters: () => void
    period: PeriodScheduleType
    datePickerOnChangeHandler: (date: any, dateString: string[]) => void
    stateSchedule: IScheduleDelivery                        
    formatsParamsValue: any
    setFormatsParamsValue: (value: any) => void
    citiesParamsValue: any
    setCitiesParamsValue: (value: any) => void
    setCheckShopsValue: (value: any) => void
}

export type ScheduleTableContentType = {
    key: string
    orderDate: string
    orderNumber: string
    shop: string
    ttnNumber: string
    receiptDatePlan: string
    receiptDateFact: string
    name: string
    code: string
    manufacturer: string
    quantity: number
    sum: number
}


export type TableScheduleFormPropsType = {
    tableContent: ScheduleTableContentType[]
    columnsAdd: any
    loading: boolean
    getColumnSearchProps: any
}

export type TableScheduleFormContainerPropsType = {
    getColumnSearchProps: any
    period: PeriodScheduleType
    user: IUser
    stateSchedule: IScheduleDelivery 
}


export type TableScheduleCondContainerPropsType = {
    getColumnSearchProps: any
    user: IUser
    stateSchedule: IScheduleDelivery 
    editScheduleDelivery: (row:ScheduleTableConditionsContentType, isCommon: boolean) => void
}


export type TableScheduleConditionsFormPropsType = {
    tableContent: ScheduleTableContentType[]
    loading: boolean
    getColumnSearchProps: any
    editScheduleDelivery: (row:ScheduleTableConditionsContentType, isCommon: boolean) => void
}

export type ScheduleConditionsPropsType = {
    tableConditionsContent: ScheduleTableContentType[]
    handleSearch: (
        selectedKeys: string[],
        confirm: () => void,
        dataIndex: string
    ) => void
    handleReset: (
        clearFilters: () => void,
        confirm: () => void
        ) => void
    loadingConditions: boolean
}


export type IScheduleDeliveryWaresGroup = {
    id: string
    value: string
}


export type IScheduleDeliveryProducer = {
    id: string
    value: string
}


export type IScheduleDeliveryTempMode = {
    id: string
    value: string
}

export type IScheduleDeliveryPropsData = {
    dateOrder: string
    timeOrder: string
    sending: {id: string, value: string}
    waresGroups: IScheduleDeliveryWaresGroup[]
    producers: IScheduleDeliveryProducer[]
    tempMode: {id: string, value: string}[]
}


export type IScheduleDeliveryComm = {
    date: string
    propsData: IScheduleDeliveryPropsData[]
}

export type ScheduleTableContentApiType = {
    id: string
    value: string
    city: ICity
    format: IFormat
    scheduleDelivery: IScheduleDeliveryComm[]
}

export type ScheduleTableConditionsContentApiType = {
    shopList: AvailableShops[]
    waresGroups: IScheduleDeliveryWaresGroup[]
    producers: IScheduleDeliveryProducer[]
    // periodicity: string
    periodicity: {value: number, name: string}
    weekendsOrder: string
    timeOrder: string
    sending: {id: string, value: string}
    // countDaysDelivery: number
    dayDelivery: string
    weekendsDelivery: string
    tempMode: {id: string, value: string}[]
    dateFrom: string
    orderDays: number
    isCommon: boolean
    // needApprovalSupplier: boolean
}

export type ScheduleTableConditionsContentType = {
    key: number
    arrShops: string[]
    arrCities: string[]
    arrFormats: string[]
    waresGroups: IScheduleDeliveryWaresGroup[]
    producers: IScheduleDeliveryProducer[]
    periodicityString: string
    periodicity: {value: number, name: string}
    weekendsOrder: string
    timeOrder: string
    sending: {id: string, value: string}
    sendingValue: string
    // countDaysDelivery: number
    dayDelivery: string
    weekendsDelivery: string
    tempMode: {id: string, value: string}[]
    arrObjCities: ICity[],
    arrObjFormats: IFormat[],
    shopList: AvailableShops[]
    orderDays: number
    isCommon: boolean
}

export enum PeriodsSchedule {
    week = 'Неделя',
    twoweek = '2 Недели',
    month = 'Месяц',
    // test = 'Тестовый'
}

export const mapPeriodsSchedule = ()  => {
    var arr= new Map();
    arr.set(PeriodsSchedule.week,{
        startDate: {
            moment: moment(),
            dateString: moment().format('DD-MM-YYYY'),
        } as DateType,
        endDate: {
            moment: moment().add(7, 'days'),
            dateString: moment().add(7, 'days').format('DD-MM-YYYY'),
        } as DateType,
    } as PeriodScheduleType);
    arr.set(PeriodsSchedule.twoweek,{
        startDate: {
            moment: moment(),
            dateString: moment().format('DD-MM-YYYY'),
        } as DateType,
        endDate: {
            moment: moment().add(14, 'days'),
            dateString: moment().add(14, 'days').format('DD-MM-YYYY'),
        } as DateType,
    } as PeriodScheduleType);
    arr.set(PeriodsSchedule.month,{
        startDate: {
            moment: moment(),
            dateString: moment().format('DD-MM-YYYY'),
        } as DateType,
        endDate: {
            moment: moment().add(1, 'month'),
            dateString: moment().add(1, 'month').format('DD-MM-YYYY'),
        } as DateType,
    } as PeriodScheduleType);
    // arr.set(PeriodsSchedule.test,{
    //     startDate: {
    //         moment: moment().add(-2, 'month'),
    //         dateString: moment().add(-2, 'month').format('DD-MM-YYYY'),
    //     } as DateType,
    //     endDate: {
    //         moment: moment(),
    //         dateString: moment().format('DD-MM-YYYY'),
    //     } as DateType,
    // } as PeriodScheduleType);
    return arr
}



    //---------------------------------------------------------
    //Schedule APPLICATION

export type ScheduleTableApplicationType = {
    sdApplicationId: string
    key: string
    number: number
    date: string
    status: ScheduleTableStatusType
    applicant: string
    comment: string
    statusClass: string
    needApprovalSupplier: boolean
    commentStatus: string
    orderDays: number
}

export type ScheduleTableStatusType = {
    value: string, 
    class: string,
    editable: boolean
}
export type ScheduleTableApplicationContentApiType = {
    id: string
    number: number
    date: string
    status: {id: string, value: string, editable: boolean}
    applicant: {id: string, value: string}
    comment: string
    needApprovalSupplier: boolean
    commentStatus: string
    orderDays: number
}

export type TableScheduleAppPropsType = {
    tableContent: ScheduleTableApplicationType[]
    loading: boolean
    getColumnSearchProps: any
    newStartDate: DateType
    newEndDate: DateType
    datePickerOnChangeHandler: (date: any, dateString: string[]) => void
    appStatuses: {id: string, value: string}[]    
    appFrom: {id: string, value: string}[]    
    statusParamsValue: string
    statusOnChange: any
    fromParamsValue:string
    fromOnChange: any
    spinDate: boolean
    spinStatus: boolean
    spinFrom: boolean
    openNotCommon: () => void
    openCommon: () => void
    scheduleApplicationEditData: (sdApplicationId: string, applicationNumber: number, comment: string) => void
    scheduleApplicationInfo: (sdApplicationId: string, applicationNumber: number, statusTag: any) => void
    sendSheduleApplication: (sdApplicationId: string) => void
    setNeedApprovalSupplier: (needApprovalSupplier: boolean) => void
    deleteSheduleApplication: (sdApplicationId: string) => void

}

export type ScheduleApplicationContainerPropsType = {
    getColumnSearchProps: any
    period: PeriodScheduleType
    currentSupplier: ISupplier
    user: IUser
    stateSchedule: IScheduleDelivery 
    visibleModalChg: boolean
    setVisibleModalChg: (visible: boolean) => void
    setCommonModalMode: (visible: boolean) => void
    initialModalValue: null | ScheduleInitialModalContentType
    setInitialModalValue: (data: null | ScheduleInitialModalContentType) => void
    newModalValue: null | ScheduleInitialModalContentType
    setNewModalValue: (data: null | ScheduleInitialModalContentType) => void
    setTitle: (data: string) => void
    sendSheduleApplication: (sdApplicationId: string) => void
    sdApplicationIdUpdateTbl: string
    setSdApplicationIdUpdateTbl: (sdApplicationId: string) => void
    setSdApplicationId: (sdApplicationId: string) => void
}

export type ModalChangeApplicationContainerPropsType = {
    visible: boolean
    setVisible: (visible: boolean) => void
    commonModalMode: boolean
    stateSchedule: IScheduleDelivery     
    currentSupplier: ISupplier 
    initialModalValue: null | ScheduleInitialModalContentType
    newModalValue: null | ScheduleInitialModalContentType
    title: string
    sendSheduleApplication: (sdApplicationId: string) => void
    setSdApplicationIdUpdateTbl: (sdApplicationId: string) => void
    sdApplicationId: string
}

export type ModalChangeApplicationFormPropsType = {
    visible: boolean
    upsertLoad: boolean
    form: FormInstance<any>
    setVisible: (visible: boolean) => void
    applyParameters: (needSend: boolean) => void
    setDefaultParameters: () => void
    stateSchedule: IScheduleDelivery                        
    formatsParamsValue: any
    setFormatsParamsValue: (value: any) => void
    citiesParamsValue: any
    setCitiesParamsValue: (value: any) => void
    filterShops: AvailableShops[]
    commanModalMode: boolean
    sending: {id: string, value: string}[]  
    formChange: boolean
    setFormChange: (visible: boolean) => void
    initialModalValue: null | ScheduleInitialModalContentType
    title: string
}

export type ScheduleInitialModalContentType = {
    formats: string[]
    cities: string[]
    shops: string[]
    waresGroups: string[]
    producers: string[]
    tempMode: string[]
    periodicity: number
    sending: string
    weekendsOrder: string[]
    timeOrder: Moment
    // countDaysDelivery: number
    dayDelivery: string[]
    weekendsDelivery: string[]
    dateFrom: Moment
    orderDays: number
}

export type ScheduleApplicationDataAddApiType = {
    shopList: string,
    waresGroups: string,
    producers: string,
    tempMode: string,
    periodicity: number,
    weekendsOrder: string,
    timeOrder: string,
    sending: string,
    // countDaysDelivery: number,
    dayDelivery: string,
    weekendsDelivery: string,
    comment: string,
    dateFrom: string,
    orderDays: number
    
}

export type ScheduleApplicationAddApiType = {
    oldData: ScheduleApplicationDataAddApiType | null,
    newData: ScheduleApplicationDataAddApiType,
    supplierCode: string
    sdApplicationId: string
    userUuid: string | null
}

export type ScheduleApplicationSendApiType = {
    sdApplicationId: string
    userUuid: string| null
}

export type ScheduleApplicationDeleteApiType = {
    sdApplicationId: string
    userUuid: string| null
}

export enum NotCompareWithInitial{
    'comment',
    'dateFrom'

        // названия полей, которые не нужно проверять на изменение при сохранении заявки
}

export type ScheduleApplicationDataApiType = {
    oldData: ScheduleTableConditionsContentApiType,
    newData: ScheduleTableConditionsContentApiType,
    sdApplicationId: string
}


export type ModalInfoApplicationPropsType = {
    visible: boolean
    setVisible: (visible: boolean) => void
    title: string
    info: ScheduleTableApplicationInfoType[]
    loading: boolean
    needApprovalSupplier:boolean
    applicationApproval: (approv: boolean) => void
}


export type ModalChangeApprovalPropsType = {
    visible: boolean
    setVisible: (visible: boolean) => void
    approval:boolean
    applyApproval: () => void
    form: FormInstance<any>
    loading: boolean
}

export type ScheduleTableApplicationInfoType = {
    key: number
    name: string
    shops: JSX.Element
    cities: JSX.Element
    formats: JSX.Element
    waresGroups: JSX.Element
    producers: JSX.Element
    periodicity: JSX.Element
    weekendsOrder: JSX.Element
    timeOrder: JSX.Element
    sending: JSX.Element
    dayDelivery: JSX.Element
    weekendsDelivery: JSX.Element
    tempMode: JSX.Element
    orderDays: JSX.Element
}

export type ApplicationsInfoFormPropsType = {
    applicationsInfo: {
        // reportingDate: string
        creating: string
        toBeAgreed: string
        toBeAgreedSupplier: string
        toBeAgreedManager: string
        overdue: string
    }
    loading: boolean
    path: string
    supplier: string
}

export type ScheduleApplicationDataChgApprovalApiType = {
    sdApplicationId: string
    approval: boolean
    comment: string
    userUuid: string| null
}