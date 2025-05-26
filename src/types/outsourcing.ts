/* eslint-disable */

import { IUser } from "types"
import { ICommon, IPeriodString, IValue } from "./common"
import {
    IOutsourcingAddDayEmployeeTableRow,
    IOutsourcingAddDayInfo,
    IOutsourcingApplicationAddRowEmployeesRequest,
    IOutsourcingApplicationsByDate,
    IOutsourcingApplicationsTableRow,
    IOutsourcingEmployeesTableRow,
    IOutsourcingPlanFactData,
    IOutsourcingPretensionEmployeeTableRow,
    IOutsourcingPretensionInfoDataResponse,
    IOutsourcingPretensionsTableRow,
    IOutsourcingSelectionEmployeesResponse,
    IOutsourcingSheetCompletedData,
    IOutsourcingSheetCompletedReport,
    IOutsourcingWorkRaitingData,
} from "api/outsourcing/types"
import { FormInstance } from "antd"

export enum StatusPretension {
    formed = "Сформирована",
    toBeApprove = "НаСогласовании",
    approve = "Согласована",
}

export interface applicationEmpoyeeInfo {
    employee: string
    guidEmployee: string
    guidStringTask: string
    date: string
}

export interface IOutsourcingState {
    period: IPeriodString
    loading: boolean
    loadingPretension: boolean
    reloadApplications: boolean
    reloadEmployees: boolean
    reloadPretensions: boolean
    viewAddEmployee: boolean
    viewEditEmployee: boolean
    viewAddPretension: boolean
    editPretensionId: string
    applicationEmpoyees: applicationEmpoyeeInfo[]
    currentEmployeeUpdateGuid: string
    checkFilterApplicationEmployees: string[]
    applicationEmpoyeesByDate: {
        [key: string]: IOutsourcingApplicationsByDate[]
    }
}

export interface IPageHeaderOutsourcingComponentProps {
    setParametersVisible: (visible: boolean) => void
    refreshTbls: () => void
    stateCommon: ICommon
    activeTab: string
    setActiveTab: (activeTab: string) => void
    instruction: string | null
    handleClickAddEmployee: (e: any) => void
    uploadFileEmployees: (options: any) => void
    downloadFileEmployees: (options: any) => void
    handleClickAddPretension: (e: any) => void
    employeesTemplateLink: string
}

export interface IPageHeaderOutsourcingContainerProps {
    setParametersVisible: (visible: boolean) => void
    refreshTbls: () => void
    activeTab: string
    setActiveTab: (activeTab: string) => void
}
export interface ITabsOutsourcingContainerProps {
    activeTab: string
    setActiveTab: (activeTab: string) => void
}
export interface IOutsourcingApplicationsContainerProps {}

export interface IOutsourcingApplicationsComponentProps {
    tableContent: IOutsourcingApplicationsTableRow[]
    columnsAdd: any
    filterListTypeWork: string[]
    filterListDirection: string[]
    filterListShop: string[]
    clickApplicationAddRow: (record: IOutsourcingApplicationsTableRow) => void
    getAddressShop: (shop: string) => string
}

export interface IOutsourcingEmployeesComponentProps {
    tableContent: IOutsourcingEmployeesTableRow[]
    loading: boolean
    filterListCity: string[]
    deleteEmployee: (record: IOutsourcingEmployeesTableRow) => void
    editEmployee: (employeeGuid: string) => void
}

export interface IFormItemRevision {
    fileData: boolean
    surname: boolean
    oldSurname: boolean
    firstname: boolean
    patronymic: boolean
    birthdate: boolean
    passportSeries: boolean
    passportNumber: boolean
    passportIssueDate: boolean
    inn: boolean
    phone: boolean
    address: boolean
    city: boolean
    date: boolean
}

export interface IOutsourcingEmployeeAddComponentProps {
    visible: boolean
    loading: boolean
    close: () => void
    applyParameters: () => void
    form: FormInstance<any>
    listCities: IValue[]
    title: string
    formItemRevision?: IFormItemRevision
    setEmployeePhoto: React.Dispatch<React.SetStateAction<string | null>>
    employeePhoto: string | null
}

export interface IOutsourcingEmployeeAddOtherItemsProps {
    formItemRevision?: IFormItemRevision
    form: FormInstance<any>
    listCities: IValue[]
}

export interface IUploadPhotoProps {
    isEdit: boolean
    visible: boolean
    setEmployeePhoto: React.Dispatch<React.SetStateAction<string | null>>
    employeePhoto: string | null
    disabled: boolean
}

export interface IOutsourcingPretensionsComponentProps {
    tableContent: IOutsourcingPretensionsTableRow[]
    loading: boolean
    filterListShop: string[]
    filterListStatus: string[]
    filterListResponsible: string[]
    pretensionInfo: (
        record: IOutsourcingPretensionsTableRow,
        index: number
    ) => void
}

export interface IOutsourcingPretensionAddComponentProps {
    visible: boolean
    loading: boolean
    close: () => void
    applyParameters: (
        needSendToApprove?: boolean,
        funcAfter?: () => void
    ) => void
    selectionEmployeeClick: () => void
    form: FormInstance<any>
    listStores: IValue[]
    dataEmployees: IOutsourcingSelectionEmployeesResponse | undefined
    onInputChangeHours: (
        record: IOutsourcingPretensionEmployeeTableRow,
        index: number,
        value: number | null
    ) => void
    activeKey: string
    setActiveKey: (activeKey: string) => void
    editPretensionId: string
    title: string
    pretensionData: IOutsourcingPretensionInfoDataResponse | undefined
}

export type IOutsourcingInfoFormProps = {
    user: IUser
}
export interface IOutsourcingApplicationRowAddContainerProps {
    visible: boolean
    setVisible: (visible: boolean) => void
    addRowRecord: IOutsourcingApplicationsTableRow
    refreshTableApplications: () => void
}

export interface OutsourcingApplicationRowAddProps {
    // setEmployeesDataRowRequiest: React.Dispatch<
    //     React.SetStateAction<IOutsourcingApplicationAddRowEmployeesRequest[]>
    // >
    addEmployeeRequest: (
        empList: IOutsourcingApplicationAddRowEmployeesRequest[]
    ) => void
    deleteEmployeeRequest: (
        emp: IOutsourcingApplicationAddRowEmployeesRequest
    ) => void
    employeesDataRowRequiest: IOutsourcingApplicationAddRowEmployeesRequest[]
    startDate: string
    endDate: string
    visible: boolean
    loading: boolean
    close: () => void
    applyParameters: () => void
    form: FormInstance<any>
    listEmployees: IOutsourcingEmployeesTableRow[]
    addRowRecord: IOutsourcingApplicationsTableRow
    isDisabledBtnSendEmployees: boolean
}
export interface IOutsourcingApplicationRowAddComponentProps {
    form: FormInstance<any>
    listEmployees: IOutsourcingEmployeesTableRow[]
    addRowRecord: IOutsourcingApplicationsTableRow
    datePickerOnChangeHandler: (date: any, dateString: string[]) => void
    changeTableEmployee: (
        employees: { employee: string; employeeGuid: string }[]
    ) => void
    columns: any[]
    newTableRows: any[]
    visible: boolean
    loading: boolean
    close: () => void
    applyParameters: () => void
    isDisabledBtnSendEmployees: boolean
    resetTableData: () => void
}

export interface OutsourcingApplicationRowAddFormComponentProps {
    form: FormInstance<any>
    listEmployees: IOutsourcingEmployeesTableRow[]
    datePickerOnChangeHandler: (date: any, dateString: string[]) => void
    changeTableEmployee: (
        employees: { employee: string; employeeGuid: string }[]
    ) => void
}

export interface IOutsourcingApplicationDayAddContainerProps {
    visible: boolean
    setVisible: (visible: boolean) => void
    addDayRecord: IOutsourcingAddDayInfo
    refreshTableApplications: () => void
}

export interface IOutsourcingApplicationDayAddComponentProps {
    visible: boolean
    loading: boolean
    close: () => void
    applyParameters: () => void
    form: FormInstance<any>
    listEmployees: IOutsourcingEmployeesTableRow[]
    addDayRecord: IOutsourcingAddDayInfo
    tableEmployees: IOutsourcingAddDayEmployeeTableRow[]
    changeTableEmployee: (
        index: number,
        employeeGuid: string | undefined,
        startTime: string,
        endTime: string,
        guidStringTask: string,
        employeeName: string | undefined
    ) => void
    breakTimePeriodClick: () => void
}

export interface IOutsourcingBreakTimePeriodComponentProps {
    visible: boolean
    loading: boolean
    close: () => void
    applyParameters: () => void
    form: FormInstance<any>
    addDayRecord: IOutsourcingAddDayInfo
}

export interface IOutsourcingTypeWorks {
    guid: string
    name: string
}

export interface IOutsourcingBaseReportProps {
    form: FormInstance<any>
    generateReport: () => void
    loading: boolean
    stateCommon: ICommon
    workTypes?: IOutsourcingTypeWorks[]
    supplier: string
    printTemplate: (template: JSX.Element) => void
}

export interface IOutsourcingSheetCompletedReportProps
    extends IOutsourcingBaseReportProps {
    reportResult?: IOutsourcingSheetCompletedData
}

export interface IOutsourcingSheetWorkRaitingProps
    extends IOutsourcingBaseReportProps {
    reportResult?: IOutsourcingWorkRaitingData
}

export interface IOutsourcingWorkRatingCompletedReportProps
    extends IOutsourcingBaseReportProps {
    reportResult: IOutsourcingWorkRaitingData
    employees: IOutsourcingEmployeesTableRow[]
}

export interface IOutsourcingWorkRatingProps {
    loading: boolean
}

export interface IOutsourcingSheetCompletedTemplProps {
    dateFrom: Date
    dateTo: Date
    supplier: string
    data: IOutsourcingSheetCompletedReport
}

export interface IOutsourcingWorkRaitingTemplProps {
    dateFrom: string
    dateTo: string
    rows: IOutsourcingWorkRaitingData
}

export interface IOutsourcingPlanFactReportProps
    extends IOutsourcingBaseReportProps {
    reportResult?: IOutsourcingPlanFactData
}

export interface IOutsourcingPlanFactTemplProps {
    dateFrom: Date
    dateTo: Date
    supplier: string
    data: IOutsourcingPlanFactData
}
