/* eslint-disable */
import { InferActionsTypes } from 'redux/store';
import {
    IOutsourcingApplicationsResponse,
    IOrderForOutsourcingApplications,
    IPaginationForOutsourcingApplications,
} from 'api/outsourcing/types';
import {
    AppointmentCompletionPendingAction,
    IApplicationEmployeeInfo,
    IApplicationEmployeesByDate,
    IFilteredDataForOutsourcingApplications,
    IPeriodString,
} from 'types';

export enum OUTSOURCING_ACTIONS {
    SET_PERIOD = 'LKP/OUTSOURCING/SET_PERIOD',
    LOADING = 'LKP/OUTSOURCING/LOADING',
    SET_RELOAD_TABLE_APPLICATIONS = 'LKP/OUTSOURCING/SET_RELOAD_TABLE_APPLICATIONS',
    SET_RELOAD_TABLE_EMPLOYEES = 'LKP/OUTSOURCING/SET_RELOAD_TABLE_EMPLOYEES',
    SET_RELOAD_TABLE_PRETENSIONS = 'LKP/OUTSOURCING/SET_RELOAD_TABLE_PRETENSIONS',
    SET_RELOAD_ALL_TABLES = 'LKP/OUTSOURCING/SET_RELOAD_ALL_TABLES',
    SET_VIEW_ADD_EMPLOYEE = 'LKP/OUTSOURCING/SET_VIEW_ADD_EMPLOYEE',
    SET_VIEW_EDIT_EMPLOYEE = 'LKP/OUTSOURCING/SET_VIEW_EDIT_EMPLOYEE',
    SET_VIEW_ADD_PRETENSION = 'LKP/OUTSOURCING/SET_VIEW_ADD_PRETENSION',
    SET_EDIT_PRETENSION_ID = 'LKP/OUTSOURCING/SET_EDIT_PRETENSION_ID',
    SET_LOADING_PRETENSION = 'LKP/OUTSOURCING/SET_LOADING_PRETENSION',
    SET_APPLICATION_EMPLOYEE = 'LKP/OUTSOURCING/SET_APPLICATION_EMPLOYEE',
    SET_APPLICATION_EMPLOYEE_BY_DATE = 'LKP/OUTSOURCING/SET_APPLICATION_EMPLOYEE_BY_DATE',
    SET_CURRENT_EMPLOYEE_GUID_UPDATE = 'LKP/OUTSOURCING/SET_CURRENT_EMPLOYEE_GUID_UPDATE',
    SET_FILTERED_DATA_FOR_APPLICATIONS = 'LKP/OUTSOURCING/SET_FILTERED_DATA_FOR_APPLICATIONS',
    SET_VIEW_APPOINTMENT_COMPLETION = 'LKP/OUTSOURCING/SET_VIEW_APPOINTMENT_COMPLETION',
    SET_APPOINTMENT_COMPLETION_PENDING_ACTION = 'LKP/OUTSOURCING/SET_APPOINTMENT_COMPLETION_PENDING_ACTION',
    SET_APPLICATIONS_DATA = 'LKP/OUTSOURCING/SET_APPLICATIONS_DATA',
    SET_APPLICATIONS_PAGINATION = 'LKP/OUTSOURCING/SET_APPLICATIONS_PAGINATION',
    SET_APPLICATIONS_SORT_PARAM = 'LKP/OUTSOURCING/SET_APPLICATIONS_SORT_PARAM',
}

export const outsourcingActions = {
    setPeriod: (payload: IPeriodString) =>
        ({
            type: OUTSOURCING_ACTIONS.SET_PERIOD,
            payload,
        }) as const,
    loading: (payload: boolean) =>
        ({
            type: OUTSOURCING_ACTIONS.LOADING,
            payload,
        }) as const,
    setReloadApplications: (payload: boolean) =>
        ({
            type: OUTSOURCING_ACTIONS.SET_RELOAD_TABLE_APPLICATIONS,
            payload,
        }) as const,
    setReloadEmployees: (payload: boolean) =>
        ({
            type: OUTSOURCING_ACTIONS.SET_RELOAD_TABLE_EMPLOYEES,
            payload,
        }) as const,
    setReloadPretensions: (payload: boolean) =>
        ({
            type: OUTSOURCING_ACTIONS.SET_RELOAD_TABLE_PRETENSIONS,
            payload,
        }) as const,
    setReloadAllTables: (payload: boolean) =>
        ({
            type: OUTSOURCING_ACTIONS.SET_RELOAD_ALL_TABLES,
            payload,
        }) as const,
    setViewAddEmployee: (payload: boolean) =>
        ({
            type: OUTSOURCING_ACTIONS.SET_VIEW_ADD_EMPLOYEE,
            payload,
        }) as const,
    setViewEditEmployee: (payload: boolean) =>
        ({
            type: OUTSOURCING_ACTIONS.SET_VIEW_EDIT_EMPLOYEE,
            payload,
        }) as const,
    setViewAddPretension: (payload: boolean) =>
        ({
            type: OUTSOURCING_ACTIONS.SET_VIEW_ADD_PRETENSION,
            payload,
        }) as const,
    setEditPretensionId: (payload: string) =>
        ({
            type: OUTSOURCING_ACTIONS.SET_EDIT_PRETENSION_ID,
            payload,
        }) as const,
    setLoadingPretension: (payload: boolean) =>
        ({
            type: OUTSOURCING_ACTIONS.SET_LOADING_PRETENSION,
            payload,
        }) as const,
    setApplicationEmployees: (payload: IApplicationEmployeeInfo[]) =>
        ({
            type: OUTSOURCING_ACTIONS.SET_APPLICATION_EMPLOYEE,
            payload,
        }) as const,
    setApplicationEmployeesByDate: (payload: IApplicationEmployeesByDate) =>
        ({
            type: OUTSOURCING_ACTIONS.SET_APPLICATION_EMPLOYEE_BY_DATE,
            payload,
        }) as const,
    setCurrentEmployeeGuidUpdate: (payload: string) =>
        ({
            type: OUTSOURCING_ACTIONS.SET_CURRENT_EMPLOYEE_GUID_UPDATE,
            payload,
        }) as const,
    setFilteredDataForApplications: (payload: IFilteredDataForOutsourcingApplications) =>
        ({
            type: OUTSOURCING_ACTIONS.SET_FILTERED_DATA_FOR_APPLICATIONS,
            payload,
        }) as const,
    setApplicationsData: (payload: IOutsourcingApplicationsResponse['data'] | null) =>
        ({
            type: OUTSOURCING_ACTIONS.SET_APPLICATIONS_DATA,
            payload,
        }) as const,
    setApplicationsPagination: (payload: IPaginationForOutsourcingApplications) =>
        ({
            type: OUTSOURCING_ACTIONS.SET_APPLICATIONS_PAGINATION,
            payload,
        }) as const,
    setApplicationsSortParam: (payload: IOrderForOutsourcingApplications | null) =>
        ({
            type: OUTSOURCING_ACTIONS.SET_APPLICATIONS_SORT_PARAM,
            payload,
        }) as const,
    setViewAppointmentCompletion: (payload: boolean) =>
        ({
            type: OUTSOURCING_ACTIONS.SET_VIEW_APPOINTMENT_COMPLETION,
            payload,
        }) as const,
    setAppointmentCompletionPendingAction: (payload: AppointmentCompletionPendingAction | null) =>
        ({
            type: OUTSOURCING_ACTIONS.SET_APPOINTMENT_COMPLETION_PENDING_ACTION,
            payload,
        }) as const,
};

export type OutsourcingActionsType = InferActionsTypes<typeof outsourcingActions>;
