import React, { Dispatch, SetStateAction } from 'react'
import { FormInstance } from 'antd'
import { Breakpoint } from 'antd/lib/_util/responsiveObserve'

export interface IUndersupply {
    currentSupplier: CurrentSupplierType
    status: StatusType
    period: PeriodType
    tableContent: UndersupplyTableContentType[]
    reasons: ReasonsType
    loading: boolean
}

export type DateType = {
    moment: any
    dateString: string
}

export type PeriodType = {
    startDate: DateType
    endDate: DateType
}

export type UndersupplyTableContentParametersType = {
    supplierCode: string
    orderStatus: string
    startDate: string
    endDate: string
}

export type UndersupplyTableContentType = {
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

export type UndersupplyTableContentApiType = {
    shop: { id: string; value: string }
    receiptDate: { id: string; value: string }
    supplierOrder: { id: string; value: string }
    nomenclature: { id: string; value: string }
    manufacturer: { id: string; value: string }
    quantity: { id: string; value: number }
    sum: { id: string; value: number }
    reason: { id: string; value: string }
    managerСomment: { id: string; value: string }
    numberTTN: { id: string; value: string }
    documentDate: { id: string; value: string }
    barcode: { id: string; value: string }
}

export type ReasonsType = {
    id: string
    value: string
}[]

export type CurrentSupplierType = {
    id: string
    value: string
}

export type StatusType = {
    id: string
    value: string
}

export type OrderStatusChangeType = {
    feature: string
    supplierCode: string
    orderNumber: string
    orderDate: string
    shopCode: string
    productCode: string
    receiptDate: string
    currentOrderStatus: string
    periodStart: string
    periodEnd: string
    orderStatus: string
    reasonCode: string
    comment: string
}

export type TableContentActionType = {
    type: string
    payload: {
        supplierCode: string
        orderStatus: string
        startDate: string
        endDate: string
    }
}

export type SetStatusActionType = {
    type: string
    payload: {
        id: string
        value: string
    }
}

export type SetPeriodActionType = {
    type: string
    payload: PeriodType
}

export type SetCurrentSupplierActionType = {
    type: string
    payload: {
        id: string
        value: string
    }
}

export type TableSupplierFormPropsType = {
    tableContent: UndersupplyTableContentType[]
    actionComposition: string[]
    handleSearch: (
        selectedKeys: string[],
        confirm: () => void,
        dataIndex: string
    ) => void
    handleReset: (clearFilters: () => void) => void
    handleActionOnClick: (
        row: UndersupplyTableContentType,
        type: string
    ) => void
}

export type UserActionContainerPropsType = {
    actionVisible: boolean
    batchParameters: { id: string; value: string }[]
    setActionVisible: (visible: boolean) => void
    rowProps: UndersupplyTableContentType
    handleUserAction: (
        batchParameter: string,
        reason: string,
        comment: string
    ) => void
    actionType: string
}

export type UserActionFormPropsType = {
    actionVisible: boolean
    actionType: string
    batchParameters: { id: string; value: string }[]
    reasons: { id: string; value: string }[]
    reasonId: string
    setReasonValue: (value: string) => void
    commentValue: string
    setCommentValue: (value: string) => void
    batchParameterValue: string
    setBatchParameterValue: (value: string) => void
    clearLocalState: () => void
    handleButtonClick: (
        event:
            | React.FormEvent<HTMLSelectElement>
            | React.MouseEvent<HTMLElement, MouseEvent>
    ) => void
}

export type ParametersTableSupplierContainerPropsType = {
    parametersVisible: boolean
    setParametersVisible: (visible: boolean) => void
}

export type ParametersPenaltyRegistryContainerPropsType = {
    parametersVisible: boolean
    setParametersVisible: (visible: boolean) => void
    period: PeriodType
    setPeriod: Dispatch<SetStateAction<PeriodType>>
}

export type MenuPenaltyRegistryFormPropsType = {
    parametersVisible: boolean
    setParametersVisible: (visible: boolean) => void
    handleClick: (event: any) => void
    period: PeriodType
    setPeriod: Dispatch<SetStateAction<PeriodType>>
}

export type ActionsColumnsType = {
    key: string
    responsive: Breakpoint[]
    align: string
    render: (row: UndersupplyTableContentType) => JSX.Element
}

export type MenuFormPropsType = {
    beforeUpload: any
    uploadExcel: any
    onChangeUpload: (info: any) => void
    parametersVisible: boolean
    setParametersVisible: (visible: boolean) => void
    handleClick: (event: any) => void
    excelMimeTypes: string[]
    excelSubMenuDisabled: boolean
}

export type MenuTableSupplierContainerPropsType = {
    currentSupplier: CurrentSupplierType
    status: StatusType
    period: PeriodType
}

export type ParametersTableSupplierFormPropsType = {
    form: FormInstance<any>
    parametersVisible: boolean
    setParametersVisible: (visible: boolean) => void
    suppliers: { id: string; value: string }[]
    currentSupplier: { id: string; value: string }
    applyParameters: () => void
    setNewSupplier: Dispatch<SetStateAction<{ id: string; value: string }>>
    status: { id: string; value: string }
    statusList: { id: string; value: string }[]
    setNewStatus: Dispatch<SetStateAction<{ id: string; value: string }>>
    setDefaultParameters: () => void
    period: PeriodType
    datePickerOnChangeHandler: (date: any, dateString: string[]) => void
}

export type MenuPenaltyRegistryContainerPropsType = {
    period: PeriodType
    setPeriod: Dispatch<SetStateAction<PeriodType>>
}

export type PenaltyRegistryFormPropsType = {
    onConfirmHandler: (
        e: React.MouseEvent<HTMLElement> | undefined,
        record: PenaltyRegistrySupplierTableContentType
    ) => void
    tableContent: PenaltyRegistrySupplierTableContentType[]
    handleSearch: (
        selectedKeys: string[],
        confirm: () => void,
        dataIndex: string
    ) => void
    handleReset: (clearFilters: () => void) => void
    form: FormInstance<any>
    isEditing: (record: PenaltyRegistrySupplierTableContentType) => void
    supplierSolutionOnChangeHandler: (
        value: string,
        record: PenaltyRegistrySupplierTableContentType
    ) => void
    supplierSolutionOnClear: (
        record: PenaltyRegistrySupplierTableContentType
    ) => void
    penaltyRegistryVisible: boolean
    onCloseHandler: () => void
    paymentOptions: TypePaymentOptions[]
    period: PeriodType
    setPeriod: Dispatch<SetStateAction<PeriodType>>
    loading: boolean
}

export type ParametersPenaltyRegistryFormPropsType = {
    form: FormInstance<any>
    parametersVisible: boolean
    setParametersVisible: (visible: boolean) => void
    applyParameters: () => void
    setDefaultParameters: () => void
    period: PeriodType
    datePickerOnChangeHandler: (date: any, dateString: string[]) => void
}

export type UploadCustomRequestType = {
    onProgress: (event: { percent: number }) => void
    onError: (event: Error, body?: Object) => void
    onSuccess: (body: Object) => void
    data: object
    filename: string
    file: any
    withCredentials: boolean
    action: string
    headers: object
}

export interface IEditableCellProps extends React.HTMLAttributes<HTMLElement> {
    editing: boolean
    dataIndex: string
    title: any
    inputType: 'text'
    record: PenaltyRegistrySupplierTableContentType
    index: number
    children: React.ReactNode
}

export type PenaltyInfoFormPropsType = {
    penaltyInfo: {
        reportingDate: string
        undersupplyAmount: string
        fineAmount: string
        pureServiceLevel: string
    }
    loading: boolean
}

export type PenaltyRegistrySupplierTableContentType = {
    key: string
    date: string
    segment: string
    serviceLevel: number
    quantity: number
    sum: number
    penaltyPercentage: number
    penaltySum: number
    managerSolution: string
    amountToPay: string
    comment: string
    supplierSolution: string
    isAvailable: boolean
}

export type PenaltyRegistrySupplierTableContentApiType = {
    supplier: { id: string; value: string }
    date: { id: string; value: string }
    segment: { id: string; value: string }
    managerSolution: { id: string; value: string }
    amountToPay: { id: string; value: string }
    comment: { id: string; value: string }
    supplierSolution: { id: string; value: string }
    undersupplyQuantity: { id: string; value: number }
    undersupplySum: { id: string; value: number }
    penaltyAmount: { id: string; value: number }
    penaltyPercentage: { id: string; value: number }
    pureServiceLevel: { id: string; value: number }
    isAvailable: { id: string; value: boolean }
}

export type BatchParametersApiType = {
    quantityOfGoods: number
    quantityOfShops: number
    quantityOfDocuments: number
}

export type TypePaymentOptions = {
    id: string
    value: string
}
