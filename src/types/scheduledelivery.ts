import { FormInstance } from 'antd'
import { DateType, ISupplier, IUser } from 'types'
import moment from 'moment'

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
}


export type PageHeaderScheduleDeliveryFormPropsType = {
    setParametersVisible: (visible: boolean) => void
    refreshTbls: () => void
    user: IUser
    handleChangeTagsPeriod: any
    selectedTags: any
}

export type PageHeaderScheduleDeliveryContainerPropsType = {
    setParametersVisible: (visible: boolean) => void
    refreshTbls: () => void
    currentSupplier: ISupplier
    // status: StatusType
    period: PeriodScheduleType
    user: IUser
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
    tableCommContent: ScheduleTableContentType[]
    tableConditionsContent: ScheduleTableContentType[]
    // columnsAddComm: any
    loadingComm: boolean
    loadingConditions: boolean
    period: PeriodScheduleType
}

export type ParamsScheduleDeliveryFormPropsType = {
    form: FormInstance<any>
    parametersVisible: boolean
    setParametersVisible: (visible: boolean) => void
    applyParameters: () => void
    // status: { id: string; value: string }
    // statusList: { id: string; value: string }[]
    // setNewStatus: Dispatch<SetStateAction<{ id: string; value: string }>>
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
    getHeightSCroll:(idTbl:string)=>number
    loading: boolean
    getColumnSearchProps: any
    scroll: number
}


export type TableScheduleFormContainerPropsType = {
    tableContent: ScheduleTableContentType[]
    getHeightSCroll:(idTbl:string)=>number
    loading: boolean
    getColumnSearchProps: any
    period: PeriodScheduleType
}


export type TableScheduleCondContainerPropsType = {
    tableContent: ScheduleTableContentType[]
    getHeightSCroll:(idTbl:string)=>number
    loading: boolean
    getColumnSearchProps: any
}


export type TableScheduleConditionsFormPropsType = {
    tableContent: ScheduleTableContentType[]
    loading: boolean
    getHeightSCroll:(idTbl:string)=>number
    getColumnSearchProps: any
    scroll: number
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
    // myRef: any
}


export type IScheduleDeliveryWaresGroup = {
    id: string
    value: string
}


export type IScheduleDeliveryPropsData = {
    dateOrder: string
    timeOrder: string
    sending: string
    waresGroups: IScheduleDeliveryWaresGroup[]
    producers: {id: string, value: string}[]
}


export type IScheduleDeliveryComm = {
    date: string
    // date: DateType
    // activity: boolean
    // dayOfWeek: string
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
    producers: {id: string, value: string}[]
    periodicity: string
    weekendsOrder: string
    timeOrder: TimeRanges
    sending: string
    countDaysDelivery: number
    dayDelivery: string
    weekendsDelivery: string
}

export type ScheduleTableConditionsContentType = {
    key: number
    arrShops: string[]
    arrCities: string[]
    arrFormats: string[]
    waresGroups: IScheduleDeliveryWaresGroup[]
    producers: string[]
    periodicity: string
    weekendsOrder: string
    timeOrder: TimeRanges
    sending: string
    countDaysDelivery: number
    dayDelivery: string
    weekendsDelivery: string
}

export enum PeriodsSchedule {
    week = 'Неделя',
    twoweek = '2 Недели',
    month = 'Месяц',
    test = 'Тестовый'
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
    arr.set(PeriodsSchedule.test,{
        startDate: {
            moment: moment().add(-1, 'month'),
            dateString: moment().add(-1, 'month').format('DD-MM-YYYY'),
        } as DateType,
        endDate: {
            moment: moment(),
            dateString: moment().format('DD-MM-YYYY'),
        } as DateType,
    } as PeriodScheduleType);
    return arr
}