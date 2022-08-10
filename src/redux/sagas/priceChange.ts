import { call, put, takeLatest } from "redux-saga/effects";
import { openNotification } from "modules/common";
import {
  PRICE_CHANGE_ACTIONS,
  priceChangeActions,
  PriceChangeActionsType,
} from "redux/actions";
import api from "modules/api";
import { APPLICATIONS_GET } from "modules/endpoints";
import { IApplications, IApplicationsApi, IApplicationsColumn } from "types";
import moment from "moment";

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

const getApplicationsData = (supplierId: string, applicationId? : string) => {
  return api.fetch(APPLICATIONS_GET, { supplierId: supplierId},undefined,{"applicationId": applicationId ? applicationId : '' });
};

const getTableContent = (data: IApplicationsApi[]) => {
  //собираем в древоводиный массив
  const tableContent: IApplications[] = data.reduce(
    (a: IApplications[], c: IApplicationsApi) => {
      let children: IApplicationsColumn = {
        key: c.id,
        name: c.name,
        number: c.number,
        date: moment(c.date, moment.ISO_8601).format("DD.MM.YYYY"),
        applicationId: c.id,
      };
      const index = a.findIndex((i: IApplications) => i.key === c.status.id);
      if (index > -1) {
        a[index].children.push(children);
      } else {
        let parent: IApplications = {
          key: c.status.id,
          name: c.status.value,
          number: "",
          date: "",
          children: [children],
          applicationId: "",
        };
        a.push(parent);
      }
      return a;
    },
    []
  );
  return tableContent;
};

function* GetApplications(action: PriceChangeActionsType) {
  try {
    const { resultCode, messages, data } = yield call(
      getApplicationsData as any,
      action.payload
    );
    if (resultCode === 1) {
      openNotification(
        "error",
        "Ошибка получения списка заявок на переоценку",
        messages[0]
      );
      yield put(priceChangeActions.loadingApplication(false));
      return;
    }
    let content = getTableContent(data as IApplicationsApi[]);
    yield put(priceChangeActions.loadApplications(content));
    yield put(priceChangeActions.loadingApplication(false));
  } catch (error) {
    openNotification("error", "Ошибка", `${error}`);
    yield put(priceChangeActions.loadingApplication(false));
  }
}

// function* AddApplications(action: PriceChangeActionsType) {
//   try {
//     const { resultCode, messages, data } = yield call(
//       getApplicationsData as any,
//       {supplierId: action.payload}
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
//     let content = getTableContent(data as IApplicationsApi[]);
//     // yield put(priceChangeActions.loadApplications(content));
//     yield put(priceChangeActions.loadingApplication(false));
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
  yield takeLatest(PRICE_CHANGE_ACTIONS.GET_APPLICATIONS, GetApplications);
}
