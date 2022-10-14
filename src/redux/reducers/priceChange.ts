import { PriceChangeActionsType, PRICE_CHANGE_ACTIONS } from "redux/actions";
import { IStatePriceChange } from "types";

const initialState: IStatePriceChange = {
  loading: false,
  // loadingApplications: false,
  loadingApplicationModal: false,
  waresGroup: null,
  waresGroupDisabled: false,
  viewApplicationAdd: false,
  reLoadApplications: true,
  reLoadWaresGroups: false,
  editApplicationId: "",
  // applications: [],
  // applicationsApi: [],
  expandedRowKeys: []
};

export type InitialStateType = typeof initialState;

export const priceChangeReducer = (
  state = initialState,
  action: PriceChangeActionsType
): InitialStateType => {
  switch (action.type) {
    case PRICE_CHANGE_ACTIONS.SET_WARES_GROUP:
      return {
        ...state,
        waresGroup: action.payload,
      };
    case PRICE_CHANGE_ACTIONS.LOADING:
      return {
        ...state,
        loading: action.payload,
      };
    // case PRICE_CHANGE_ACTIONS.LOADING_APPLICATIONS:
    //   return {
    //     ...state,
    //     loadingApplications: action.payload,
    //   };
    case PRICE_CHANGE_ACTIONS.LOADING_APPLICATION_MODAL:
      return {
        ...state,
        loadingApplicationModal: action.payload,
      }
    case PRICE_CHANGE_ACTIONS.SET_WARESGROUP_DISABLED:
      return {
        ...state,
        waresGroupDisabled: action.payload,
      };
    case PRICE_CHANGE_ACTIONS.SET_VIEW_APPLICATION_ADD:
      return {
        ...state,
        viewApplicationAdd: action.payload,
      };
    case PRICE_CHANGE_ACTIONS.SET_RE_LOAD_APPLICATIONS:
      return {
        ...state,
        reLoadApplications: action.payload,
      };
    case PRICE_CHANGE_ACTIONS.SET_RE_LOAD_WARESGROUPS:
      return {
        ...state,
        reLoadWaresGroups: action.payload,
      };
    case PRICE_CHANGE_ACTIONS.SET_EDIT_APPLICATION_ID:
      return {
        ...state,
        editApplicationId: action.payload,
      };
    // case PRICE_CHANGE_ACTIONS.LOAD_APPLICATIONS:
    //   return {
    //     ...state,
    //     applications: action.payload,
    //   };
    // case PRICE_CHANGE_ACTIONS.LOAD_APPLICATIONS_API:
    //   return {
    //     ...state,
    //     applicationsApi: action.payload,
    //   };      
    case PRICE_CHANGE_ACTIONS.SET_EXPANDED_ROW_KEYS:
      return {
        ...state,
        expandedRowKeys: action.payload,
      };
    // case PRICE_CHANGE_ACTIONS.ADD_APPLICATIONS:
    //     return {
    //         ...state,
    //         applications: action.payload,
    //     }
    default:
      return state;
  }
};
