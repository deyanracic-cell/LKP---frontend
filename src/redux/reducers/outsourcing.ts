import { DateFormat, IOutsourcingState, IPeriodString } from "types";

import { OUTSOURCING_ACTIONS, OutsourcingActionsType } from "redux/actions";
import dayjs from "dayjs";

const initialState: IOutsourcingState = {
    period: {
        startDate: dayjs().startOf('month').format(DateFormat.toStringDDDot),
        endDate: dayjs().endOf('month').format(DateFormat.toStringDDDot),
    } as IPeriodString,
    loading: false,
    reloadApplications: false,
    reloadEmployees: false,
    reloadPretensions: false,
    viewAddEmployee: false,
    viewEditEmployee: false,
    viewAddPretension: false,
    editPretensionId: '',
    loadingPretension: false,
    employeePhoto: '',
    applicationEmpoyees: [],
    checkFilterApplicationEmployees: ['all'],
    applicationEmpoyeesByDate: {},
    currentEmployeeUpdate: {
        address: '',
        birthdate: '',
        city: '',
        cityGuid: '',
        date: '',
        employee: '',
        employeeGuid: '',
        fileData: '',
        firstname: '',
        inn: '',
        passport: '',
        passportNumber: '',
        passportSeries: '',
        patronymic: '',
        phone: '',
        reasonForRevision: '',
        status: '',
        statusName: '',
        surname: '',
        guidUnreliable: '',
        oldSurname: '',
        passportIssueDate: '',
        checkID: '',
    },
}

export type InitialStateType = typeof initialState;

export const outsourcingReducer = (
    state = initialState,
    action: OutsourcingActionsType
): InitialStateType => {
    switch (action.type) {
        case OUTSOURCING_ACTIONS.SET_PERIOD:
            return {
                ...state,
                period: action.payload,
            }
        case OUTSOURCING_ACTIONS.LOADING:
            return {
                ...state,
                loading: action.payload,
            }
        case OUTSOURCING_ACTIONS.SET_RELOAD_TABLE_APPLICATIONS:
            return {
                ...state,
                reloadApplications: action.payload,
            }
        case OUTSOURCING_ACTIONS.SET_RELOAD_TABLE_EMPLOYEES:
            return {
                ...state,
                reloadEmployees: action.payload,
            }
        case OUTSOURCING_ACTIONS.SET_RELOAD_TABLE_PRETENSIONS:
            return {
                ...state,
                reloadPretensions: action.payload,
            }
        case OUTSOURCING_ACTIONS.SET_RELOAD_ALL_TABLES:
            return {
                ...state,
                reloadApplications: action.payload,
                reloadEmployees: action.payload,
                reloadPretensions: action.payload,
            }
        case OUTSOURCING_ACTIONS.SET_VIEW_ADD_EMPLOYEE:
            return {
                ...state,
                viewAddEmployee: action.payload,
            }
        case OUTSOURCING_ACTIONS.SET_VIEW_EDIT_EMPLOYEE:
            return {
                ...state,
                viewEditEmployee: action.payload,
            }
        case OUTSOURCING_ACTIONS.SET_VIEW_ADD_PRETENSION:
            return {
                ...state,
                viewAddPretension: action.payload,
            }
        case OUTSOURCING_ACTIONS.SET_EDIT_PRETENSION_ID:
            return {
                ...state,
                editPretensionId: action.payload,
            }
        case OUTSOURCING_ACTIONS.SET_LOADING_PRETENSION:
            return {
                ...state,
                loadingPretension: action.payload,
            }
        case OUTSOURCING_ACTIONS.SET_EMPLOYEE_PHOTO:
            return {
                ...state,
                employeePhoto: action.payload,
            }
        case OUTSOURCING_ACTIONS.SET_APPLICATION_EMPLOYEE:
            return {
                ...state,
                applicationEmpoyees: action.payload,
            }
        case OUTSOURCING_ACTIONS.SET_APPLICATION_EMPLOYEE_BY_DATE:
            return {
                ...state,
                applicationEmpoyeesByDate: action.payload,
            }
        case OUTSOURCING_ACTIONS.SET_CURRENT_EMPLOYEE_UPDATE:
            return {
                ...state,
                currentEmployeeUpdate: {
                    ...action.payload,
                },
            }
        case OUTSOURCING_ACTIONS.SET_CHECK_FILTER_APPLICATION_EMPLOYEE:
            return {
                ...state,
                checkFilterApplicationEmployees: action.payload,
            }
        default:
            return state
    }
}
