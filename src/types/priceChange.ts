import { CheckboxOptionType, FormInstance } from 'antd'
import { IPeriod, IValue } from './common'

export interface IStatePriceChange {
    loading: boolean
    waresGroup: null | IValue
    waresGroupDisabled: boolean
    viewApplicationAdd: boolean
}

export interface IHeaderPriceChangeComponent {
    instruction: string | null
    handleClickExcel: (e: any) => void
    disabledClick: (checked: boolean) => void
    waresGroupDisabled: boolean
    handleClickAddApplication: (e: any) => void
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

export interface IApplicationProps {
    loading: boolean
    visible: boolean
    closeModal: () => void
    data: IWaresLists[]
    formats: CheckboxOptionType[]
    waresGroup?: string
    activeWares: boolean
    setActiveWares: (activeWares: boolean) => void
    form: FormInstance<any>
    onInputChange: (key:string, index: number, value: string) => void
    
    columnsAdd: any

}

export interface IPriceWaresApi {
    lastPrice: number
    lastDate: string
    newPrice: number
    yearPrice: number
    comment: string
}

export interface IRegionPriceWaresApi extends IPriceWaresApi{
    id: string
    value: string
}

export interface IWaresListsApi {
    id: string
    activity: boolean
    name: string
    code: string
    producer: string
    // commonPrice: IPriceWaresApi
    regionsPrice: IRegionPriceWaresApi[]
}


export interface IWaresLists {
    id: string
    activity: boolean
    name: string
    code: string
    producer: string
    // lastPriceCommon: number
    // lastDateCommon: string
    // newPriceCommon: number
    // yearPriceCommon: number
    // commentCommon: string
    regionsPrice: IRegionPriceWaresApi[]
    // newPerYear: number
    // newPerCommon: number
}

