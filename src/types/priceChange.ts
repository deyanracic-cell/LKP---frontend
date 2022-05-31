import { FormInstance } from 'antd'
import { IPeriod, IValue } from './common'

export interface IStatePriceChange {
    loading: boolean
    waresGroup: null | IValue
    waresGroupDisabled: boolean
}

export interface IHeaderPriceChangeComponent {
    instruction: string | null
    handleClickExcel: (e: any) => void
    disabledClick: (checked: boolean) => void
    waresGroupDisabled: boolean
}

export interface IApplicationsApi {
    id: string
    name: string
    number: string
    date: string
    status: IValue
}

export interface IApplicationsColumn {
    key: string
    name: string
    number: string
    date: string
}


export interface IApplications extends IApplicationsColumn {
    children : IApplicationsColumn[]
}

export interface IApplicationsProps {
    loading: boolean
    data: IApplications[]
}

export interface IWaresGroupsApi {
    id: string
    name: string
    date: string
}

export interface IWaresGroups {
    key: string
    id: string
    name: string
    date: string
}

export interface IWaresGroupsProps {
    loading: boolean
    data: IWaresGroups[]
    rowOnClick: (record: IWaresGroups) => void
    waresGroupState: IValue | null
}

