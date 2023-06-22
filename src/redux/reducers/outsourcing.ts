import { DateType, IOutsourcingState, IPeriodOutsourcing } from "types";

import { OUTSOURCING_ACTIONS, OutsourcingActionsType } from "redux/actions";
import moment from "moment";

const initialState: IOutsourcingState = {
  period: {
    startDate: {
      moment: moment().startOf("month"),
      dateString: moment().startOf("month").format("DD-MM-YYYY"),
    } as DateType,
    endDate: {
      moment: moment().endOf("month"),
      dateString: moment().endOf("month").format("DD-MM-YYYY"),
    } as DateType,
  } as IPeriodOutsourcing,
  loading: false,
  reloadApplications: false,
  reloadEmployees: false,
  reloadPretensions: false,
  viewAddEmployee: false,
  viewAddPretension: false,
  editPretensionId: "",
  loadingPretension: false
};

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
    default:
      return state;
  }
};
