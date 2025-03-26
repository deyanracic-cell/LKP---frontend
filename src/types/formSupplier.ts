/* eslint-disable */

import type { UploadRequestOption } from "rc-upload/lib/interface"
import { UploadFile } from "antd/lib"
import { IDiadocCounteragent, IFilePostData } from "api/formSupplier/types"
import { DebouncedFunc } from "lodash"
import Reaptcha from "reaptcha"
import { IWaresGroupsComm } from "api/common/types"
import { IValueLabel } from "./common"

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

export interface ISignUpFormProps {
    submitRegistration(values: any): Promise<boolean | void>
    formMapRef: React.MutableRefObject<React.MutableRefObject<any>[]>
    setLoading(loading: boolean): any
    setReCapthca(reCapthca: boolean): any
    captchaRef: React.LegacyRef<Reaptcha> | undefined
    contactErrorInfo: IContactErrorInfo
    checkContact: (contactValue: number) => void
    debouncedInnSearch: DebouncedFunc<(inn: string) => void>
    filteredServices: ISignUpFormService[]
    filteredWaresGroups: IWaresGroupsComm[]
    handleTypeChange: (value: string) => void
    typeValues: IValueLabel[] | undefined
}

export interface ISignUpFormStepOne {
    typeValues: IValueLabel[] | undefined
    handleTypeChange: (value: string) => void
    checkContact: (contactValue: number) => void
    debouncedInnSearch: DebouncedFunc<(inn: string) => void>
    contactErrorInfo: IContactErrorInfo
}
export interface ISignUpFormStepThree {
    filteredWaresGroups: IWaresGroupsComm[]
    filteredServices: ISignUpFormService[]
    setReCapthca: (reCapthca: boolean) => void
    captchaRef: React.LegacyRef<Reaptcha> | undefined
    setLoading: (loading: boolean) => void
}
export interface ISignUpFormService {
    label: React.ReactNode
    value: string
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

export interface IContactErrorInfo {
    message: string
    visible: boolean
}
