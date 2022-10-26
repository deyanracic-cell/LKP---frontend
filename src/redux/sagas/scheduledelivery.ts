import { openNotification } from "modules/common";
import { SCHEDULE_DELIVERY_TEMPORARY_PERIOD, SCHEDULE_POSSIBLE_OPTIONS } from "modules/endpoints";
import { call, put, takeLatest } from "redux-saga/effects";
import {
  scheduleDeliveryActions,
  ScheduleDeliveryActionsType,
  SCHEDULE_DELIVERY_ACTIONS,
} from "redux/actions";
import api from "modules/api";
import { DateType, IPeriod, IPossibleOptions } from "types";
import moment from "moment";

function* SetReloadAllTables(action: ScheduleDeliveryActionsType) {
  const bool = action.payload as boolean;
  yield put(scheduleDeliveryActions.setReloadConditions(bool));
  yield put(scheduleDeliveryActions.setReloadApplications(bool));
  yield put(scheduleDeliveryActions.setReloadCommon(bool));
}

const getPossibleOptions = (supplierCode: string) => {
  return api.fetch(SCHEDULE_POSSIBLE_OPTIONS, { supplierCode: supplierCode });
};

function* GetPossibleOptions(action: ScheduleDeliveryActionsType) {
  try {
    const { resultCode, messages, data } = yield call(
      getPossibleOptions as any,
      action.payload
    );
    if (resultCode === 1) {
      openNotification(
        "error",
        "Ошибка при получении соответствий Товарная группа - Производитель - Температурный режим",
        messages[0]
      );
      return;
    }
    yield put(
      scheduleDeliveryActions.setPossibleOptions(data as IPossibleOptions[])
    );
  } catch (error) {
    openNotification("error", "Ошибка", `${error}`);
  }
}

const getTemporaryPeriod = () => {
  return api.fetch(SCHEDULE_DELIVERY_TEMPORARY_PERIOD);
};

function* GetTemporaryPeriod(action: ScheduleDeliveryActionsType) {
  try {
    const { resultCode, messages, data } = yield call(
      getTemporaryPeriod as any
    );
    if (resultCode === 1) {
      openNotification(
        "error",
        "Ошибка при получении периода для временных графиков",
        messages[0]
      );
      return;
    }
    let object: IPeriod | undefined= undefined;
    if (data) {
      const momentDateFrom = moment(data.dateFrom, moment.ISO_8601);
      const momentDateTo = moment(data.dateTo, moment.ISO_8601);
      object = {
        startDate: {
          moment: momentDateFrom,
          dateString: momentDateFrom.format("DD-MM-YYYY"),
        } as DateType,
        endDate: {
          moment: momentDateTo,
          dateString: momentDateTo.format("DD-MM-YYYY"),
        } as DateType,
      };
    }

    yield put(
      scheduleDeliveryActions.setAvailableTemporaryPeriod(object)
    );
  } catch (error) {
    openNotification("error", "Ошибка", `${error}`);
  }
}

export default function* watchCommon() {
  yield takeLatest(
    SCHEDULE_DELIVERY_ACTIONS.SET_RELOAD_ALL_TABLES,
    SetReloadAllTables
  );
  yield takeLatest(
    SCHEDULE_DELIVERY_ACTIONS.GET_POSSIBLE_OPTIONS,
    GetPossibleOptions
  );
  yield takeLatest(
    SCHEDULE_DELIVERY_ACTIONS.GET_TEMPORARY_PERIOD,
    GetTemporaryPeriod
  );
}
