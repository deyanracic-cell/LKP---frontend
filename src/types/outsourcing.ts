import { Dispatch, SetStateAction } from 'react';

import { FormInstance } from 'antd';
import {
    IOrderForOutsourcingApplications,
    IOutsourcingApplicationsByDate,
    IOutsourcingApplicationsResponse,
    IOutsourcingEmployeesTableRow,
    IOutsourcingPlanFactData,
    IOutsourcingPretensionEmployeeTableRow,
    IOutsourcingPretensionInfoDataResponse,
    IOutsourcingPretensionsTableRow,
    IOutsourcingSelectionEmployeesResponse,
    IOutsourcingSheetCompletedReport,
    IOutsourcingWorkRaitingData,
    IPaginationForOutsourcingApplications,
} from 'api/outsourcing/types';
import { Dayjs } from 'dayjs';

import { ICommon, IPeriodString, IValue } from './common';

export interface IApplicationEmployeeInfo {
    employee: string;
    guidEmployee: string;
    guidStringTask: string;
    date: string;
}

export interface IApplicationEmployeesByDate {
    [key: string]: IOutsourcingApplicationsByDate[];
}

export interface IFilteredDataForOutsourcingApplications {
    period: IPeriodString;
    stores: string[];
    direction: string[];
    typeWork: string[];
    employeeGuid: string[];
}

export type AppointmentCompletionPendingAction =
    | { type: 'logout' }
    | { type: 'supplierPortalNavigation'; link: string; isNewTab?: boolean };

export interface IOutsourcingState {
    period: IPeriodString;
    loading: boolean;
    loadingPretension: boolean;
    reloadApplications: boolean;
    reloadEmployees: boolean;
    reloadPretensions: boolean;
    viewAddEmployee: boolean;
    viewEditEmployee: boolean;
    viewAddPretension: boolean;
    editPretensionId: string;
    applicationEmpoyees: IApplicationEmployeeInfo[];
    currentEmployeeUpdateGuid: string;
    applicationEmployeesByDate: IApplicationEmployeesByDate;
    applicationsData: IOutsourcingApplicationsResponse['data'] | null;
    applicationsPagination: IPaginationForOutsourcingApplications;
    applicationsSortParam: IOrderForOutsourcingApplications | null;
    filtersForApplications: IFilteredDataForOutsourcingApplications;
    viewAppointmentCompletion: boolean;
    appointmentCompletionPendingAction: AppointmentCompletionPendingAction | null;
}

export interface IFormItemRevision {
    fileData: boolean;
    surname: boolean;
    oldSurname: boolean;
    firstname: boolean;
    patronymic: boolean;
    birthdate: boolean;
    documentType: boolean;
    passportSeries: boolean;
    passportNumber: boolean;
    passportIssueDate: boolean;
    inn: boolean;
    phone: boolean;
    address: boolean;
    city: boolean;
    date: boolean;
}

export interface IUploadPhotoProps {
    isEdit: boolean;
    visible: boolean;
    setEmployeePhoto: Dispatch<SetStateAction<string | null>>;
    employeePhoto: string | null;
    disabled: boolean;
}

export interface IOutsourcingPretensionsComponentProps {
    tableContent: IOutsourcingPretensionsTableRow[];
    loading: boolean;
    filterListShop: string[];
    filterListStatus: string[];
    filterListResponsible: string[];
    pretensionInfo: (record: IOutsourcingPretensionsTableRow, index: number) => void;
}

export interface IOutsourcingPretensionAddComponentProps {
    visible: boolean;
    loading: boolean;
    close: () => void;
    applyParameters: (needSendToApprove?: boolean, funcAfter?: () => void) => void;
    selectionEmployeeClick: () => void;
    form: FormInstance;
    listStores: IValue[];
    dataEmployees: IOutsourcingSelectionEmployeesResponse | undefined;
    onInputChangeHours: (
        record: IOutsourcingPretensionEmployeeTableRow,
        index: number,
        value: number | null,
    ) => void;
    activeKey: string;
    setActiveKey: (activeKey: string) => void;
    editPretensionId: string;
    title: string;
    pretensionData: IOutsourcingPretensionInfoDataResponse | undefined;
}

export interface IOutsourcingTypeWorks {
    guid: string;
    name: string;
}

export interface IOutsourcingBaseReportProps {
    form: FormInstance;
    generateReport: () => void;
    loading: boolean;
    stateCommon: ICommon;
    workTypes?: IOutsourcingTypeWorks[];
    supplier: string;
    printTemplate: (template: JSX.Element) => void;
}

export interface IOutsourcingWorkRatingCompletedReportProps extends IOutsourcingBaseReportProps {
    reportResult: IOutsourcingWorkRaitingData;
    employees: IOutsourcingEmployeesTableRow[];
}

export interface IOutsourcingSheetCompletedTemplProps {
    dateFrom: Date;
    dateTo: Date;
    supplier: string;
    data: IOutsourcingSheetCompletedReport;
}

export interface IOutsourcingPlanFactTemplProps {
    dateFrom: Date;
    dateTo: Date;
    supplier: string;
    data: IOutsourcingPlanFactData;
    isPrint: boolean;
}

export interface IOutsourcingApplicationReportForm {
    period: Dayjs[];
    checkStores?: string[];
    separate?: boolean;
    workTypes?: string[];
}
