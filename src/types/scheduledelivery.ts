import { FormInstance } from 'antd'
import { DateType, ISupplier, IUser } from 'types'

export interface ICity {
    id: string
    value: string | null
}

export interface IFormat {
    id: string
    value: string | null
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
    refreshTableContent: () => void
    onChangeUpload: (info: any) => void
    user: IUser
}

export type PageHeaderScheduleDeliveryContainerPropsType = {
    setParametersVisible: (visible: boolean) => void
    refreshTableContent: () => void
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
    handleSearch: (
        selectedKeys: string[],
        confirm: () => void,
        dataIndex: string
    ) => void
    handleReset: (clearFilters: () => void) => void
}


export type IScheduleDeliveryWaresGroup = {
    id: string
    value: string
}


export type IScheduleDeliveryComm = {
    date: string
    // date: DateType
    activity: boolean
    dayOfWeek: string
    waresGroups: IScheduleDeliveryWaresGroup[]
}

export type ScheduleTableContentApiType = {
    id: string
    value: string
    city: ICity
    format: IFormat
    scheduleDelivery: IScheduleDeliveryComm[]
}