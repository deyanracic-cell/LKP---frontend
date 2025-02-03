/* eslint-disable */

import {
    IOutsourcingApplicationsByDate,
    IOutsourcingEmployeesTableRow,
} from "api/outsourcing/types"
import { InferActionsTypes } from "redux/store"
import { applicationEmpoyeeInfo, IPeriodString } from "types"

export enum OUTSOURCING_ACTIONS {
    SET_PERIOD = "LKP/SCHEDULE_DELIVERY/SET_PERIOD",
    LOADING = "LKP/SCHEDULE_DELIVERY/LOADING",
    SET_RELOAD_TABLE_APPLICATIONS = "LKP/SCHEDULE_DELIVERY/SET_RELOAD_TABLE_APPLICATIONS",
    SET_RELOAD_TABLE_EMPLOYEES = "LKP/SCHEDULE_DELIVERY/SET_RELOAD_TABLE_EMPLOYEES",
    SET_RELOAD_TABLE_PRETENSIONS = "LKP/SCHEDULE_DELIVERY/SET_RELOAD_TABLE_PRETENSIONS",
    SET_RELOAD_ALL_TABLES = "LKP/SCHEDULE_DELIVERY/SET_RELOAD_ALL_TABLES",
    SET_VIEW_ADD_EMPLOYEE = "LKP/SCHEDULE_DELIVERY/SET_VIEW_ADD_EMPLOYEE",
    SET_VIEW_EDIT_EMPLOYEE = "LKP/SCHEDULE_DELIVERY/SET_VIEW_EDIT_EMPLOYEE",
    SET_VIEW_ADD_PRETENSION = "LKP/SCHEDULE_DELIVERY/SET_VIEW_ADD_PRETENSION",
    SET_EDIT_PRETENSION_ID = "LKP/SCHEDULE_DELIVERY/SET_EDIT_PRETENSION_ID",
    SET_LOADING_PRETENSION = "LKP/SCHEDULE_DELIVERY/SET_LOADING_PRETENSION",
    SET_EMPLOYEE_PHOTO = "LKP/OUTSOUTCING/SET_EMPLOYEE_PHOTO",
    SET_APPLICATION_EMPLOYEE = "LKP/OUTSOUTCING/SET_APPLICATION_EMPLOYEE",
    SET_CHECK_FILTER_APPLICATION_EMPLOYEE = "LKP/OUTSOUTCING/SET_CHECKP_FILTER_APPLICATION_EMPLOYEE",
    SET_APPLICATION_EMPLOYEE_BY_DATE = "LKP/OUTSOUTCING/SET_APPLICATION_EMPLOYEE_BY_DATE",
    // SET_CURRENT_EMPLOYEE_UPDATE = 'LKP/OUTSOUTCING/SET_CURRENT_EMPLOYEE_UPDATE',
    SET_CURRENT_EMPLOYEE_GUID_UPDATE = "LKP/OUTSOUTCING/SET_CURRENT_EMPLOYEE_GUID_UPDATE",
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
    setEmployeePhoto: (payload: string | null) =>
        ({
            type: OUTSOURCING_ACTIONS.SET_EMPLOYEE_PHOTO,
            payload,
        }) as const,
    setApplicationEmployees: (payload: applicationEmpoyeeInfo[]) =>
        ({
            type: OUTSOURCING_ACTIONS.SET_APPLICATION_EMPLOYEE,
            payload,
        }) as const,
    setApplicationEmployeesByDate: (payload: {
        [key: string]: IOutsourcingApplicationsByDate[]
    }) =>
        ({
            type: OUTSOURCING_ACTIONS.SET_APPLICATION_EMPLOYEE_BY_DATE,
            payload,
        }) as const,
    setCurrentEmployeeGuidUpdate: (payload: string) =>
        ({
            type: OUTSOURCING_ACTIONS.SET_CURRENT_EMPLOYEE_GUID_UPDATE,
            payload,
        }) as const,

    setCheckFilterApplicationEmployees: (payload: string[]) =>
        ({
            type: OUTSOURCING_ACTIONS.SET_CHECK_FILTER_APPLICATION_EMPLOYEE,
            payload,
        }) as const,
}

export type OutsourcingActionsType = InferActionsTypes<
    typeof outsourcingActions
>
