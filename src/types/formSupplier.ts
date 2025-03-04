/* eslint-disable */

import type { UploadRequestOption } from "rc-upload/lib/interface"
import { UploadFile } from "antd/lib"
import {
    CustomValidateErrorEntity,
    IDiadocCounteragent,
    IFilePostData,
} from "api/formSupplier/types"

export interface FromSupplierComponentProps {
    submitStepRegistration(
        steps: number,
        needSuccessMess: boolean
    ): Promise<boolean | void>
    formId: string
    formMapRef: React.MutableRefObject<React.MutableRefObject<any>[]>
    loading: boolean
    setLoading(loading: boolean): any
    uploadFile(options: UploadRequestOption<any>, codeFile: string): void
    deleteFile(file: UploadFile<File>): Promise<boolean | void>
    fileUploadList: IFilePostData[]
    returnFileList(codeFile: string): UploadFile<any>[]
    validateAndsubmitFirstStepRegistration(step: number): void
    submitForm(values: any): Promise<boolean | void>
    disabledForm: boolean
    statusName: string
    diadocCounteragentsResponse: IDiadocCounteragent[]
    diadocCounteragentsFetch: (inn: string) => void
    isLoadingDiadocCounteragents: boolean
    requiredPriority: boolean
    handlePriorityChangeRequired: (waresGroups: ISupplierWaresGroup[]) => void
    handleStepValidationError: (
        step: number,
        errorInfo: CustomValidateErrorEntity,
        actionType: "save" | "next"
    ) => void
}

export interface ISupplierName {
    full_with_opf: string
    short_with_opf: string
}

export interface ISupplierManagement {
    name: string
    post: string
}
export interface ISupplierAddress {
    value: string
}
enum SupplierType {
    legal = "LEGAL",
    individual = "INDIVIDUAL",
}
export interface ISupplierState {
    status: SupplierStatusType
}
export enum SupplierStatusType {
    active = "ACTIVE",
    liquidating = "LIQUIDATING",
    liquidated = "LIQUIDATED",
    bankrupt = "BANKRUPT",
    reorganizing = "REORGANIZING",
}

export interface ISupplierDataByName {
    name: ISupplierName
    inn: string
    kpp: string
    ogrn: string
    okpo: string
    type: SupplierType
    management: ISupplierManagement
    address: ISupplierAddress
    state: ISupplierState
}

export type ContragentContactTableData = {
    post: string
    required: boolean
    inputNameJob: string
    inputNameFio: string
    inputNamePhone: string
    inputNameEmail: string
}
export interface ISupplierWaresGroup {
    id: null
    waresFood: string
    groupType: number
    segmentType: string
    brands: null
    status: string
    priority: boolean
    segments: null
}
