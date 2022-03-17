import { FormInstance } from 'antd'
import { DateType, ISupplier, IUser, IValue } from 'types'
import moment, { Moment } from 'moment'

export interface IAvailableShops extends IValue {
    city: IValue
    format: IValue
}

export interface IPeriodSchedule {
    startDate: DateType
    endDate: DateType
}

export interface IScheduleDelivery {
    period: IPeriodSchedule
    availableShops: IAvailableShops[]
    availableCities: IValue[]
    availableFormats: IValue[]
    filterShops: IAvailableShops[]
    checkShops: IAvailableShops[]
    availableProducers: IValue[]
    availableWaresGroups: IValue[]
    availableTempModes: IValue[]
    loading: boolean
}


export interface IPageHeaderScheduleDeliveryForm {
    setParametersVisible: (visible: boolean) => void
    refreshTbls: () => void
    user: IUser
    stateSchedule: IScheduleDelivery  
    handleClickExcel: (e: any) => void
}

export interface IPageHeaderScheduleDeliveryContainerProps {
    setParametersVisible: (visible: boolean) => void
    refreshTbls: () => void
    currentSupplier: ISupplier
    // status: StatusType
    period: IPeriodSchedule
    user: IUser
    stateSchedule: IScheduleDelivery  
    activeTab: string
}

export interface IParamsScheduleDeliveryContainerProps {
    parametersVisible: boolean
    setParametersVisible: (visible: boolean) => void
    period: IPeriodSchedule
    stateSchedule: IScheduleDelivery                        
    formatsParamsValue: any
    setFormatsParamsValue: (value: any) => void
    citiesParamsValue: any
    setCitiesParamsValue: (value: any) => void
}
export interface ITabsScheduleDeliveryContainerProps {
    period: IPeriodSchedule
    currentSupplier: ISupplier
    user: IUser
    stateSchedule: IScheduleDelivery  
    activeTab: string
    setActiveTab: (activeTab: string) => void
}

export interface IParamsScheduleDeliveryFormProps {
    form: FormInstance<any>
    parametersVisible: boolean
    setParametersVisible: (visible: boolean) => void
    applyParameters: () => void
    setDefaultParameters: () => void
    period: IPeriodSchedule
    datePickerOnChangeHandler: (date: any, dateString: string[]) => void
    stateSchedule: IScheduleDelivery                        
    formatsParamsValue: any
    setFormatsParamsValue: (value: any) => void
    citiesParamsValue: any
    setCitiesParamsValue: (value: any) => void
    setCheckShopsValue: (value: any) => void
}

export interface IScheduleTableContent {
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


export interface ITableScheduleFormProps {
    tableContent: IScheduleTableContent[]
    columnsAdd: any
    loading: boolean
    getColumnSearchProps: any
}

export interface ITableScheduleFormContainerProps {
    getColumnSearchProps: any
    period: IPeriodSchedule
    user: IUser
    stateSchedule: IScheduleDelivery 
}


export interface ITableScheduleCondContainerProps {
    getColumnSearchProps: any
    user: IUser
    stateSchedule: IScheduleDelivery 
    editScheduleDelivery: (row:IScheduleTableConditionsContent, isCommon: boolean) => void
}


export interface ITableScheduleConditionsFormProps {
    tableContent: IScheduleTableContent[]
    loading: boolean
    getColumnSearchProps: any
    editScheduleDelivery: (row:IScheduleTableConditionsContent, isCommon: boolean) => void
    scroll: number
}

export interface IScheduleConditionsProps {
    tableConditionsContent: IScheduleTableContent[]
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


export interface IScheduleDeliveryPropsData {
    dateOrder: string
    timeOrder: string
    sending: IValue
    waresGroups: IValue[]
    producers: IValue[]
    tempMode: IValue[]
}


export interface IScheduleDeliveryComm {
    date: string
    propsData: IScheduleDeliveryPropsData[]
}

export interface IScheduleTableContentApi extends IValue {
    city: IValue
    format: IValue
    scheduleDelivery: IScheduleDeliveryComm[]
}

export interface IScheduleDeliveryDays {
    day:string
    orderDays: number
}

export interface IScheduleTableConditionsContentApi {
    shopList: IAvailableShops[]
    waresGroups: IValue[]
    producers: IValue[]
    periodicity: {value: number, name: string}
    weekendsOrder: string
    timeOrder: string
    sending: IValue
    // dayDelivery: string
    weekendsDelivery: string
    tempMode: IValue[]
    dateFrom: string
    // orderDays: number
    isCommon: boolean
    deliveryDays: IScheduleDeliveryDays[]
}

export interface IScheduleTableConditionsContent {
    key: number
    arrShops: string[]
    arrCities: string[]
    arrFormats: string[]
    waresGroups: IValue[]
    producers: IValue[]
    periodicityString: string
    periodicity: {value: number, name: string}
    weekendsOrder: string
    timeOrder: string
    sending: IValue
    sendingValue: string
    // countDaysDelivery: number
    // dayDelivery: string
    weekendsDelivery: string
    tempMode: IValue[]
    arrObjCities: IValue[],
    arrObjFormats: IValue[],
    shopList: IAvailableShops[]
    // orderDays: number
    isCommon: boolean
    deliveryDays: IScheduleDeliveryDays[]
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
    } as IPeriodSchedule);
    arr.set(PeriodsSchedule.twoweek,{
        startDate: {
            moment: moment(),
            dateString: moment().format('DD-MM-YYYY'),
        } as DateType,
        endDate: {
            moment: moment().add(14, 'days'),
            dateString: moment().add(14, 'days').format('DD-MM-YYYY'),
        } as DateType,
    } as IPeriodSchedule);
    arr.set(PeriodsSchedule.month,{
        startDate: {
            moment: moment(),
            dateString: moment().format('DD-MM-YYYY'),
        } as DateType,
        endDate: {
            moment: moment().add(1, 'month'),
            dateString: moment().add(1, 'month').format('DD-MM-YYYY'),
        } as DateType,
    } as IPeriodSchedule);
    return arr
}

//---------------------------------------------------------
//Schedule APPLICATION

export interface IScheduleTableApplication {
    sdApplicationId: string
    key: string
    number: number
    date: string
    status: IScheduleTableStatus
    applicant: string
    comment: string
    statusClass: string
    needApprovalSupplier: boolean
    commentStatus: string
    // orderDays: number
}

export interface IScheduleTableStatus {
    value: string, 
    class: string,
    editable: boolean
}
export interface IScheduleTableApplicationContentApi {
    id: string
    number: number
    date: string
    status: {id: string, value: string, editable: boolean}
    applicant: IValue
    comment: string
    needApprovalSupplier: boolean
    commentStatus: string
    // orderDays: number
}

export interface ITableScheduleAppProps {
    tableContent: IScheduleTableApplication[]
    loading: boolean
    getColumnSearchProps: any
    newStartDate: DateType
    newEndDate: DateType
    datePickerOnChangeHandler: (date: any, dateString: string[]) => void
    appStatuses: IValue[]    
    appFrom: IValue[]    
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

export interface IScheduleApplicationContainerProps {
    getColumnSearchProps: any
    period: IPeriodSchedule
    currentSupplier: ISupplier
    user: IUser
    stateSchedule: IScheduleDelivery 
    visibleModalChg: boolean
    setVisibleModalChg: (visible: boolean) => void
    setCommonModalMode: (visible: boolean) => void
    initialModalValue: null | IScheduleInitialModalContent
    setInitialModalValue: (data: null | IScheduleInitialModalContent) => void
    newModalValue: null | IScheduleInitialModalContent
    setNewModalValue: (data: null | IScheduleInitialModalContent) => void
    setTitle: (data: string) => void
    sendSheduleApplication: (sdApplicationId: string) => void
    sdApplicationIdUpdateTbl: string
    setSdApplicationIdUpdateTbl: (sdApplicationId: string) => void
    setSdApplicationId: (sdApplicationId: string) => void
}

export interface IModalChangeApplicationContainerProps {
    visible: boolean
    setVisible: (visible: boolean) => void
    commonModalMode: boolean
    stateSchedule: IScheduleDelivery     
    currentSupplier: ISupplier 
    initialModalValue: null | IScheduleInitialModalContent
    newModalValue: null | IScheduleInitialModalContent
    title: string
    sendSheduleApplication: (sdApplicationId: string) => void
    setSdApplicationIdUpdateTbl: (sdApplicationId: string) => void
    sdApplicationId: string
}

export interface IModalChangeApplicationFormProps {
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
    filterShops: IAvailableShops[]
    commanModalMode: boolean
    sending: IValue[]  
    formChange: boolean
    setFormChange: (visible: boolean) => void
    initialModalValue: null | IScheduleInitialModalContent
    title: string
    inputList: { name: string, number: number, orderDays:number}[] |[]
    handleAddFullClick: () => void
    handleAddClick: (name:string, number:string) => void
    handleRemoveClick: (name:string) => void
    handleInputChange: (e: any, index:number) => void
}

export interface IScheduleInitialModalContent {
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
    itemsOrderDays: {}
    deliveryDays: IScheduleDeliveryDays[]
}

export interface IScheduleApplicationDataAddApi {
    shopList: string,
    waresGroups: string,
    producers: string,
    tempMode: string,
    periodicity: number,
    weekendsOrder: string,
    timeOrder: string,
    sending: string,
    // countDaysDelivery: number,
    // dayDelivery: string,
    weekendsDelivery: string,
    comment: string,
    dateFrom: string,
    // orderDays: number
    deliveryDays: IScheduleDeliveryDays[]
    
}

export interface IScheduleApplicationAddApi {
    oldData: IScheduleApplicationDataAddApi | null,
    newData: IScheduleApplicationDataAddApi,
    supplierCode: string
    sdApplicationId: string
    userUuid: string | null
}

export interface IScheduleApplicationSendApi {
    sdApplicationId: string
    userUuid: string| null
}

export interface IScheduleApplicationDeleteApi {
    sdApplicationId: string
    userUuid: string| null
}

export enum NotCompareWithInitial{
    'comment',
    'dateFrom'

        // названия полей, которые не нужно проверять на изменение при сохранении заявки
}

export interface IScheduleApplicationDataApi {
    oldData: IScheduleTableConditionsContentApi,
    newData: IScheduleTableConditionsContentApi,
    sdApplicationId: string
}


export interface IModalInfoApplicationProps {
    visible: boolean
    setVisible: (visible: boolean) => void
    title: string
    info: IScheduleTableApplicationInfo[]
    loading: boolean
    needApprovalSupplier:boolean
    applicationApproval: (approv: boolean) => void
}


export interface IModalChangeApprovalProps {
    visible: boolean
    setVisible: (visible: boolean) => void
    approval:boolean
    applyApproval: () => void
    form: FormInstance<any>
    loading: boolean
}

export interface IScheduleTableApplicationInfo {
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
    // dayDelivery: JSX.Element
    weekendsDelivery: JSX.Element
    tempMode: JSX.Element
    // orderDays: JSX.Element
    deliveryDays: JSX.Element
}

export interface IApplicationsInfoFormProps {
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

export interface IApplicationDataChgApprovalApi {
    sdApplicationId: string
    approval: boolean
    comment: string
    userUuid: string| null
}