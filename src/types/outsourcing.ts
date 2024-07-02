import { IUser } from 'types'
import { ICommon, IPeriodString, IValue } from './common'
import {
    IOutsourcingAddDayEmployeeTableRow,
    IOutsourcingApplications,
    IOutsourcingApplicationsTableRow,
    IOutsourcingEmployeesTableRow,
    IOutsourcingPretensionEmployeeTableRow,
    IOutsourcingPretensionInfoDataResponse,
    IOutsourcingPretensionsTableRow,
    IOutsourcingSelectionEmployeesResponse,
    IOutsourcingSheetCompletedData,
    IOutsourcingSheetCompletedReport,
} from 'api/outsourcing/types'
import { FormInstance } from 'antd'
import exp from 'constants'

export enum StatusPretension {
    formed = 'Сформирована',
    toBeApprove = 'НаСогласовании',
    approve = 'Согласована',
}

// export interface IPeriodOutsourcing {
//   startDate: DateType;
//   endDate: DateType;
// }

export interface IOutsourcingState {
    period: IPeriodString
    loading: boolean
    loadingPretension: boolean
    // reloadConditions: boolean;
    // reloadCommon: boolean;
    reloadApplications: boolean
    reloadEmployees: boolean
    reloadPretensions: boolean
    viewAddEmployee: boolean
    viewAddPretension: boolean
    editPretensionId: string
    employeePhoto: string
}

export interface IPageHeaderOutsourcingComponentProps {
    setParametersVisible: (visible: boolean) => void
    // setSettingsVisible: (visible: boolean) => void;
    refreshTbls: () => void
    stateCommon: ICommon
    // handleClickExcel: (e: any) => void;
    activeTab: string
    instruction: string | null
    handleClickAddEmployee: (e: any) => void
    uploadFileEmployees: (options: any) => void
    downloadFileEmployees: (options: any) => void
    handleClickAddPretension: (e: any) => void
    employeesTemplateLink: string
}

export interface IPageHeaderOutsourcingContainerProps {
    setParametersVisible: (visible: boolean) => void
    // setSettingsVisible: (visible: boolean) => void;
    refreshTbls: () => void
    activeTab: string
    // handleClickAddConditions: (event: any) => void;
}
export interface ITabsOutsourcingContainerProps {
    activeTab: string
    setActiveTab: (activeTab: string) => void
    // title: string;
    // setTitle: (title: string) => void;
    // needSetDefaultParams: boolean;
    // setNeedSetDefaultParams: (i: boolean) => void;
    // visibleModalChg: boolean;
    // setVisibleModalChg: (i: boolean) => void;
    // visibleModalCancel: boolean;
    // setVisibleModalCancel: (i: boolean) => void;
}
export interface IOutsourcingApplicationsContainerProps {}

export interface IOutsourcingApplicationsComponentProps {
    tableContent: IOutsourcingApplicationsTableRow[]
    columnsAdd: any
    loading: boolean
    filterListTypeWork: string[]
    filterListDirection: string[]
    filterListShop: string[]
    clickApplicationAddRow: (record: IOutsourcingApplicationsTableRow) => void
}

export interface IOutsourcingEmployeesComponentProps {
    tableContent: IOutsourcingEmployeesTableRow[]
    loading: boolean
    filterListCity: string[]
    deleteEmployee: (record: IOutsourcingEmployeesTableRow) => void
}

export interface IOutsourcingEmployeeAddComponentProps {
    visible: boolean
    loading: boolean
    close: () => void
    applyParameters: () => void
    form: FormInstance<any>
    listCities: IValue[]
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
    // filterListEmployee: string[]
    // filterListDirection: string[]
    // filterListTypeWork: string[]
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
}

export interface IOutsourcingApplicationRowAddComponentProps {
    visible: boolean
    loading: boolean
    close: () => void
    applyParameters: () => void
    form: FormInstance<any>
    listEmployees: IOutsourcingEmployeesTableRow[]
    addRowRecord: IOutsourcingApplicationsTableRow
    stateOutsourcing: IOutsourcingState
}
export interface IOutsourcingApplicationDayAddContainerProps {
    visible: boolean
    setVisible: (visible: boolean) => void
    addDayRecord: {
        record: IOutsourcingApplicationsTableRow
        data: IOutsourcingApplications
    }
}

export interface IOutsourcingApplicationDayAddComponentProps {
    visible: boolean
    loading: boolean
    close: () => void
    applyParameters: () => void
    form: FormInstance<any>
    listEmployees: IOutsourcingEmployeesTableRow[]
    addDayRecord: {
        record: IOutsourcingApplicationsTableRow
        data: IOutsourcingApplications
    }
    tableEmployees: IOutsourcingAddDayEmployeeTableRow[]
    changeTableEmployee: (
        index: number,
        employeeGuid: string | undefined,
        startTime: string,
        endTime: string,
        guidStringTask: string
    ) => void
    breakTimePeriodClick: () => void
}

export interface IOutsourcingBreakTimePeriodComponentProps {
    visible: boolean
    loading: boolean
    close: () => void
    applyParameters: () => void
    form: FormInstance<any>
    addDayRecord: {
        record: IOutsourcingApplicationsTableRow
        data: IOutsourcingApplications
    }
}

interface IOutsourcingStore {
    store: string
}

export interface IOutsourcingTypeWorks {
    guid: string
    name: string
}

interface IOutsourcingEmployees {
    employee: string
}

export interface IOutsourcingSheetCompletedReportProps {
    form: FormInstance<any>
    generateReport: () => void
    loading: boolean
    stateCommon: ICommon
    workTypes?: IOutsourcingTypeWorks[]
    reportResult?: IOutsourcingSheetCompletedData
}

export interface IOutsourcingSheetCompletedTemplProps {
    dateFrom: Date
    dateTo: Date
    data: IOutsourcingSheetCompletedReport
}