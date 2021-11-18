import { FormInstance } from 'antd'
import { ISupplier, IUser } from 'types'
import {PeriodType} from 'types'

export interface ICity {
    id: string | null
    value: string | null
}

export interface IFormat {
    id: string | null
    value: string | null
}

export type AvailableShops = {
    id: string
    value: string
    city: ICity
    format: IFormat
}

export interface IScheduleDelivery {
    period: PeriodType
    availableShops: AvailableShops[]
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
    period: PeriodType
    user: IUser
}

export type ParamsScheduleDeliveryContainerPropsType = {
    parametersVisible: boolean
    setParametersVisible: (visible: boolean) => void
    period: PeriodType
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
    period: PeriodType
    datePickerOnChangeHandler: (date: any, dateString: string[]) => void
}