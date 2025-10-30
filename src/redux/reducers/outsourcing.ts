import dayjs from 'dayjs';
import { OUTSOURCING_ACTIONS, OutsourcingActionsType } from 'redux/actions';
import { DateFormat, IOutsourcingState } from 'types';

const startDate = dayjs().startOf('month').format(DateFormat.toStringDDDot);
const endDate = dayjs().endOf('month').format(DateFormat.toStringDDDot);
const defaultApplicationsPagination = {
    pageNumber: 1,
    pageSize: 10,
};

const initialState: IOutsourcingState = {
    period: { startDate, endDate },
    loading: false,
    reloadApplications: false,
    reloadEmployees: false,
    reloadPretensions: false,
    viewAddEmployee: false,
    viewEditEmployee: false,
    viewAddPretension: false,
    editPretensionId: '',
    loadingPretension: false,
    applicationEmpoyees: [],
    applicationEmployeesByDate: {},
    applicationsData: null,
    applicationsPagination: defaultApplicationsPagination,
    applicationsSortParam: null,
    currentEmployeeUpdateGuid: '',
    filtersForApplications: {
        period: { startDate, endDate },
        stores: [],
        direction: [],
        typeWork: [],
        employeeGuid: [],
    },
    viewAppointmentCompletion: false,
    appointmentCompletionPendingAction: null,
};

// eslint-disable-next-line default-param-last
export const outsourcingReducer = (state = initialState, action: OutsourcingActionsType) => {
    switch (action.type) {
        case OUTSOURCING_ACTIONS.SET_PERIOD:
            return {
                ...state,
                period: action.payload,
            };
        case OUTSOURCING_ACTIONS.LOADING:
            return {
                ...state,
                loading: action.payload,
            };
        case OUTSOURCING_ACTIONS.SET_RELOAD_TABLE_APPLICATIONS:
            return {
                ...state,
                reloadApplications: action.payload,
            };
        case OUTSOURCING_ACTIONS.SET_RELOAD_TABLE_EMPLOYEES:
            return {
                ...state,
                reloadEmployees: action.payload,
            };
        case OUTSOURCING_ACTIONS.SET_RELOAD_TABLE_PRETENSIONS:
            return {
                ...state,
                reloadPretensions: action.payload,
            };
        case OUTSOURCING_ACTIONS.SET_RELOAD_ALL_TABLES:
            return {
                ...state,
                reloadApplications: action.payload,
                reloadEmployees: action.payload,
                reloadPretensions: action.payload,
            };
        case OUTSOURCING_ACTIONS.SET_VIEW_ADD_EMPLOYEE:
            return {
                ...state,
                viewAddEmployee: action.payload,
            };
        case OUTSOURCING_ACTIONS.SET_VIEW_EDIT_EMPLOYEE:
            return {
                ...state,
                viewEditEmployee: action.payload,
            };
        case OUTSOURCING_ACTIONS.SET_VIEW_ADD_PRETENSION:
            return {
                ...state,
                viewAddPretension: action.payload,
            };
        case OUTSOURCING_ACTIONS.SET_EDIT_PRETENSION_ID:
            return {
                ...state,
                editPretensionId: action.payload,
            };
        case OUTSOURCING_ACTIONS.SET_LOADING_PRETENSION:
            return {
                ...state,
                loadingPretension: action.payload,
            };
        case OUTSOURCING_ACTIONS.SET_APPLICATION_EMPLOYEE:
            return {
                ...state,
                applicationEmpoyees: action.payload,
            };
        case OUTSOURCING_ACTIONS.SET_APPLICATION_EMPLOYEE_BY_DATE:
            return {
                ...state,
                applicationEmployeesByDate: action.payload,
            };
        case OUTSOURCING_ACTIONS.SET_APPLICATIONS_DATA:
            return {
                ...state,
                applicationsData: action.payload,
            };
        case OUTSOURCING_ACTIONS.SET_APPLICATIONS_PAGINATION:
            return {
                ...state,
                applicationsPagination: action.payload,
            };
        case OUTSOURCING_ACTIONS.SET_APPLICATIONS_SORT_PARAM:
            return {
                ...state,
                applicationsSortParam: action.payload,
            };
        case OUTSOURCING_ACTIONS.SET_CURRENT_EMPLOYEE_GUID_UPDATE:
            return {
                ...state,
                currentEmployeeUpdateGuid: action.payload,
            };
        case OUTSOURCING_ACTIONS.SET_FILTERED_DATA_FOR_APPLICATIONS:
            return {
                ...state,
                filtersForApplications: action.payload,
            };
        case OUTSOURCING_ACTIONS.SET_VIEW_APPOINTMENT_COMPLETION:
            return {
                ...state,
                viewAppointmentCompletion: action.payload,
            };
        case OUTSOURCING_ACTIONS.SET_APPOINTMENT_COMPLETION_PENDING_ACTION:
            return {
                ...state,
                appointmentCompletionPendingAction: action.payload,
            };
        default:
            return state;
    }
};
