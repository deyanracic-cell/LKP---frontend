/* eslint-disable */

import type { UploadRequestOption } from "rc-upload/lib/interface"
import { UploadFile } from "antd/lib"
import {
    ICitiesResponse,
    ICitiesTransportSchemeResponse,
    ICommercialRulesResponse,
    IContactsResponse,
    IDiadocCounteragent,
    IFilePostData,
    IFilesSystemsResponse,
    IFreeDeliveryResponse,
    IOrganizationTypesResponse,
    ISaveFormPostSecondStep,
    ISupplierDataByNameResponse,
    ITaxSystemsResponse,
    ITempModesResponse,
    IValueLabelAlco,
    IValueLabelTypical,
    IValueLabelTypicalResponse,
} from "api/formSupplier/types"
import { DebouncedFunc } from "lodash"
import Reaptcha from "reaptcha"
import { IWaresGroupsRegistrationResponse } from "api/registrartion/types"
import { IValueResponse } from "api/types"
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
export interface IFormSupplierStepOneProps {
    disabledForm: boolean
    blockingFiled: boolean | undefined
    requiredPriority: boolean
    formMapRef: React.MutableRefObject<React.MutableRefObject<any>[]>
    debouncedFetch: DebouncedFunc<(text: string) => void>
    submitStepRegistration(
        steps: number,
        needSuccessMess: boolean
    ): Promise<boolean | void>
    diadocCounteragentsFetch: (inn: string) => void
    handleWaresGroupChange: (index: number) => void
    handleWaresFoodChange: (index: number) => void
    handleSegmentsChange: (index: number) => void
    handlePriorityChange: (e: any, index: number) => void
    handleViceNoNumberChange: (v: any) => void
    handleNoNumberChange: (v: any) => void
    diadocCounteragentsResponse: IDiadocCounteragent[]
    contactListResponse: IContactsResponse | undefined
    infoByName: ISupplierDataByNameResponse | undefined
    taxSystemsResponse: ITaxSystemsResponse | undefined
    formatsResponse: IValueResponse | undefined
    waresGroupsResponse: IWaresGroupsRegistrationResponse | undefined
    organizationStatusTMResponse: IValueLabelTypicalResponse | undefined
    organizationTypesResponse: IOrganizationTypesResponse | undefined
    commercialOfferTypesResponse: IValueLabelTypicalResponse | undefined
    optionsDisabledAlco: (
        options: IValueLabelAlco[] | undefined,
        alcoIs: number | undefined
    ) => {
        label: any
        value: any
        disabled: boolean
    }[]
    setIsAlco: React.Dispatch<React.SetStateAction<number | undefined>>
    isAlco: number | undefined
    handleBikDataFetch: (bik: string) => void
    loadingInfoBankData: boolean
    handleAdditionalBikDataFetch: (bik: string) => void
    loadingAdditionalInfoBankData: boolean
}
export interface IFormSupplierStepTwoProps {
    disabledForm: boolean
    blockingFiled: boolean | undefined
    submitStepRegistration(
        steps: number,
        needSuccessMess: boolean
    ): Promise<boolean | void>
    handleChangeCitiesTransportSchemes: (
        allValues: Partial<ISaveFormPostSecondStep>
    ) => void
    returnStandardFileList: () => string
    propsTypicalConditions: (
        value: any,
        options: any
    ) => {
        className?: string | undefined
        help?: string | JSX.Element | undefined
        validateStatus?:
            | ""
            | "success"
            | "error"
            | "warning"
            | "validating"
            | undefined
        rules: any[]
    }
    optionsDisabled: (options: IValueLabelTypical[] | undefined) => {
        label: any
        value: any
        disabled: boolean
    }[]
    citiesTransportSchemeResponse: ICitiesTransportSchemeResponse | undefined
    methodSendingResponse: IValueLabelTypicalResponse | undefined
    conditionsSendingResponse: IValueLabelTypicalResponse | undefined
    waresGroupsResponse: IWaresGroupsRegistrationResponse | undefined
    freeDeliveryResponse: IFreeDeliveryResponse | undefined
    citiesResponse: ICitiesResponse | undefined
    tempModesResponse: ITempModesResponse | undefined
}

export interface IFormSupplierStepThreeProps {
    disabledForm: boolean
    blockingFiled: boolean | undefined
    formMapRef: React.MutableRefObject<React.MutableRefObject<any>[]>
    submitStepRegistration(
        steps: number,
        needSuccessMess: boolean
    ): Promise<boolean | void>
    propsRulesTypicalConditions: (
        value: number | undefined,
        key: string,
        addonAfter: string
    ) => {
        fieldProps:
            | {
                  addonAfter: string
                  className?: undefined
              }
            | {
                  className: string
                  addonAfter: string
              }
        help?: string | JSX.Element | undefined
        validateStatus?: any
        rules: any[]
    }
    propsTypicalConditions: (
        value: any,
        options: any
    ) => {
        className?: string | undefined
        help?: string | JSX.Element | undefined
        validateStatus?:
            | ""
            | "success"
            | "error"
            | "warning"
            | "validating"
            | undefined
        rules: any[]
    }
    commercialRulesResponse: ICommercialRulesResponse | undefined
    waresGroupsResponse: IWaresGroupsRegistrationResponse | undefined
    transferOfOwnershipResponse: IValueLabelTypicalResponse | undefined
}
export interface IFormSupplierStepFourProps {
    disabledForm: boolean
    blockingFiled: boolean | undefined
    priceListTemplateLink: string | null
    filesResponse: IFilesSystemsResponse | undefined
    returnFileList(codeFile: string): UploadFile<any>[]
    uploadFile(options: UploadRequestOption<any>, codeFile: string): void
    deleteFile(file: UploadFile<File>): Promise<boolean | void>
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
    checkHandleEmail: (email: string) => void
    loadingCheckEmail: boolean
    emailCheckError: string | undefined
    loadingCheckPhone: boolean
    checkHandlePhone: (phone: string) => void
    phoneCheckError: string | undefined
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

export interface ISignUpFormStepTwo {
    checkHandleEmail: (email: string) => void
    loadingCheckEmail: boolean
    emailCheckError: string | undefined
    loadingCheckPhone: boolean
    checkHandlePhone: (phone: string) => void
    phoneCheckError: string | undefined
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
