import { call, put, select, takeLatest } from "redux-saga/effects";
import { openNotification } from "modules/common";
import {
  PRICE_CHANGE_ACTIONS,
  priceChangeActions,
  PriceChangeActionsType,
} from "redux/actions";
import api from "modules/api";
// import { APPLICATIONS_GET } from "modules/endpoints";
import {
  actionStatus,
  IApplicationAdd,
  // IApplicationsResponse,
  // IApplicationsApi,
  // IApplicationsColumn,
  StatusApplication,
} from "types";
import moment from "moment";
import { IRootState } from "redux/reducers/state";
// const getApplicationsApiState = (state: IRootState): IApplicationsApi[] =>
//   state.priceChange.applicationsApi;
const getExpandedRowKeysState = (state: IRootState): string[] =>
  state.priceChange.expandedRowKeys;

function* SetViewApplicationAdd(action: PriceChangeActionsType) {
  try {
    const view = action.payload as boolean;
    if (!view) {
      yield put(priceChangeActions.setEditApplicationID(""));
    }
  } catch (error) {
    openNotification("error", "Ошибка", `${error}`);
  }
}

// const getApplicationsData = (supplierId: string, applicationId?: string) => {
//   return api.fetch(APPLICATIONS_GET, { supplierId: supplierId }, undefined, {
//     applicationId: applicationId ? applicationId : "",
//   });
// };

// const getTableContent = (data: IApplicationsApi[]) => {
//   //собираем в древоводиный массив
//   const tableContent: IApplicationsResponse[] = data.reduce(
//     (a: IApplicationsResponse[], c: IApplicationsApi) => {
//       let children: IApplicationsColumn = {
//         key: c.id,
//         name: c.name,
//         number: c.number,
//         date: moment(c.date, moment.ISO_8601).format("DD.MM.YYYY"),
//         applicationId: c.id,
//         focus: c.focus,
//       };
//       const index = a.findIndex((i: IApplicationsResponse) => i.key === c.status.id);
//       if (index > -1) {
//         a[index].children.push(children);
//       } else {
//         let parent: IApplicationsResponse = {
//           key: c.status.id,
//           name: c.status.value,
//           number: "",
//           date: "",
//           children: [children],
//           applicationId: "",
//           focus: false,
//           sortStatus: actionStatus.get(c.status.id as StatusApplication)?.orderNum
//         };
//         a.push(parent);
//       }
//       return a;
//     },
//     []
//   );
//   return tableContent;
// };

// function* GetApplications(action: PriceChangeActionsType) {
//   try {
//     const { resultCode, messages, data } = yield call(
//       getApplicationsData as any,
//       action.payload
//     );
//     if (resultCode === 1) {
//       openNotification(
//         "error",
//         "Ошибка получения списка заявок на переоценку",
//         messages[0]
//       );
//       yield put(priceChangeActions.loadingApplication(false));
//       return;
//     }
//     // let content = getTableContent(data as IApplicationsApi[]);
//     yield put(
//       priceChangeActions.loadApplicationsApi(data as IApplicationsApi[])
//     );
//     // yield put(priceChangeActions.loadingApplication(false));
//   } catch (error) {
//     openNotification("error", "Ошибка", `${error}`);
//     yield put(priceChangeActions.loadingApplication(false));
//   }
// }

// function* LoadApplicationsApi(action: PriceChangeActionsType) {
//   try {
//     let content = getTableContent(action.payload as IApplicationsApi[]);
//     yield put(priceChangeActions.loadApplications(content));
//     yield put(priceChangeActions.loadingApplication(false));
//   } catch (error) {
//     openNotification("error", "Ошибка", `${error}`);
//     yield put(priceChangeActions.loadingApplication(false));
//   }
// }

// function* UpdateApplicationTableData(action: PriceChangeActionsType) {
//   try {
//     const payload = action.payload as IApplicationAdd;
//     const { resultCode, messages, data } = yield call(
//       getApplicationsData as any,
//       payload.supplierId,
//       payload.applicationId
//     );
//     if (resultCode === 1) {
//       openNotification(
//         "error",
//         "Ошибка получения списка заявок на переоценку",
//         messages[0]
//       );
//       yield put(priceChangeActions.loadingApplication(false));
//       return;
//     }
//     const content = data[0] as IApplicationsApi;
//     content.focus = true;
//     const store: IApplicationsApi[] = yield select(getApplicationsApiState);
//     const expandedRowKeys: string[] = yield select(getExpandedRowKeysState);
//     if (!expandedRowKeys.includes(content.status.id)){
//       yield put(priceChangeActions.setExpandedRowKeys([...expandedRowKeys, content.status.id]));
//     }
//     const storeCopy = [...store]

//     // contents.forEach((content) => {
//     const index = storeCopy.findIndex((s) => s.id === content.id);
//     if (index > -1) {
//       storeCopy[index] = content;
//     } else {
//       storeCopy.push(content);
//     }
//     // });
//     yield put(priceChangeActions.loadApplicationsApi(storeCopy));
//     // yield put(priceChangeActions.loadingApplication(false));
//   } catch (error) {
//     openNotification("error", "Ошибка", `${error}`);
//     yield put(priceChangeActions.loadingApplication(false));
//   }
// }

export default function* watchPriceChange() {
  yield takeLatest(
    PRICE_CHANGE_ACTIONS.SET_VIEW_APPLICATION_ADD,
    SetViewApplicationAdd
  );
  // yield takeLatest(PRICE_CHANGE_ACTIONS.GET_APPLICATIONS, GetApplications);
  // yield takeLatest(
  //   PRICE_CHANGE_ACTIONS.UPDATE_APPLICATION_TABLE_DATA,
  //   UpdateApplicationTableData
  // );
  // yield takeLatest(
  //   PRICE_CHANGE_ACTIONS.LOAD_APPLICATIONS_API,
  //   LoadApplicationsApi
  // );
}
