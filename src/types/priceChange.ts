/* eslint-disable */

import { FormInstance } from "antd"
import {
    IApplications,
    IWaresGroupsResponse,
    IRegionPriceWaresApi,
    IWaresPriceHistoryRequest,
} from "api/priceChange/types"
import { IValue } from "./common"
import { Dayjs } from "dayjs"

export enum StatusApplication {
    formation = "Формирование",
    formed = "Сформирована",
    toBeAgreed = "НаСогласовании",
    agreed = "Согласована",
    processedSupplier = "ОбработаноПоставщиком",
    rejected = "Отклонена",
    reApprove = "Пересогласование",
}

export const actionStatus = new Map([
    [
        StatusApplication.formation,
        {
            value: "Формирование",
            access: [
                "formation",
                "save",
                "delete",
                "upload",
                "group",
                "editPrice",
                "edit",
            ],
            orderNum: 1,
        },
    ],
    [
        StatusApplication.formed,
        {
            value: "Сформирована",
            access: ["cancelFormation", "sendToApprove", "download"],
            orderNum: 2,
        },
    ],
    [
        StatusApplication.toBeAgreed,
        { value: "На согласовании", access: ["download"], orderNum: 3 },
    ],
    [
        StatusApplication.agreed,
        {
            value: "Согласована",
            access: ["download", "reApprove"],
            orderNum: 4,
        },
    ],
    [
        StatusApplication.processedSupplier,
        { value: "Обработано поставщиком", access: [], orderNum: 5 },
    ],
    [
        StatusApplication.rejected,
        { value: "Отклонена", access: ["download", "reApprove"], orderNum: 6 },
    ],
    [
        StatusApplication.reApprove,
        {
            value: "Пересогласование",
            access: ["download", "sendToApprove", "edit", "saveReApprove"],
            orderNum: 7,
        },
    ],
])

export interface IStatePriceChange {
    loading: boolean
    loadingApplicationModal: boolean
    waresGroup: null | IValue
    waresGroupDisabled: boolean
    viewApplicationAdd: boolean
    reLoadApplications: boolean
    reLoadWaresGroups: boolean
    editApplicationId: string
    expandedRowKeys: string[]
}

export interface IApplicationAdd {
    supplierId: string
    applicationId: string
}

export interface IWaresLists {
    id: string
    activity: boolean
    name: string
    code: string
    producer: string
    regionsPrice: IRegionPriceWaresApi[]
    warning: boolean
    warningDescription: string
}

export interface ICommentProps {
    visible: boolean
    closeModal: () => void
    applyParameters: () => void
    form: FormInstance<any>
}

export interface IHistoryProps {
    visible: boolean
    closeModal: () => void
    historyParams: IWaresPriceHistoryRequest
    handleClickDownloadHistoryExcel: () => void
    loading: boolean
}
export interface IGroupProps {
    loading: boolean
    visible: boolean
    closeModal: () => void
    applyParameters: () => void
    data: IGroupData[]
    selectedRowKeys: string[]
    setSelectedRowKeys: (selectedRowKeys: any) => void
    form: FormInstance<any>
    regions: IValue[]
    openCommentModal: (rowIndex: number, text: string) => void
    onInputChange: (
        key: string,
        records: { index: number; value: string | number }[]
    ) => void
    nameNewPrice: (id: string) => string
    copyPriceClick: (recordId: string) => void
    copyCommentClick: (recordId: string, value: string) => void
    onSelectFieldChange: (value: string[]) => void
    fieldValue: string[]
}

export interface IGroupContainersProps {
    visibleGroup: boolean
    setVisibleGroup: (visibleGroup: boolean) => void
    data: IWaresLists[]
    regions: IValue[]
    changeGroupApplication: (
        recordsPrice: IChangePriceData[],
        recordsComment: IChangeData[]
    ) => void
    formApplication: FormInstance<any>
    nameNewPriceCommon: (id: string, regionId?: string) => string
}

export interface IChangeData {
    // index: number;
    value: string | number
    regionId: string
    recordId: string
}
export interface IChangePriceData {
    index: number
    value: string | number
    regionId: string
    recordId: string
}

export interface IGroupData {
    id: string
    name: string
    price: number | string
    comment: string
}

export interface IGroupCopyProps {
    visible: boolean
    closeModal: () => void
    applyParameters: () => void
    data: IGroupData[]
    selectedRowKeys: string[]
    setSelectedRowKeys: (selectedRowKeys: any) => void
    copyParams: { field: string; value: string }
}

export interface IAttachmentsProps {
    applicationId: string
    visible: boolean
    uploadFile: any
    deleteFile: (fileId: string) => void
}

export interface IFilterParamsForApplications {
    name: string
    number: string
    date: Dayjs | null
}
