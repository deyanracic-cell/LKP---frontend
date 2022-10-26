import { InferActionsTypes } from "redux/store";
import {
  IPeriodSchedule,
  // IPossibleOptions,
  IScheduleInitialModalContent,
} from "types";

export enum SCHEDULE_DELIVERY_ACTIONS {
  SET_PERIOD = "LKP/SCHEDULE_DELIVERY/SET_PERIOD",
  LOADING = "LKP/SCHEDULE_DELIVERY/LOADING",
  SET_INITIAL_MODAL_VALUE = "LKP/SCHEDULE_DELIVERY/SET_INITIAL_MODAL_VALUE",
  SET_NEW_MODAL_VALUE = "LKP/SCHEDULE_DELIVERY/SET_NEW_MODAL_VALUE",
  SET_RELOAD_TABLE_CONDITIONS = "LKP/SCHEDULE_DELIVERY/SET_RELOAD_TABLE_CONDITIONS",
  SET_RELOAD_TABLE_APPLICATIONS = "LKP/SCHEDULE_DELIVERY/SET_RELOAD_TABLE_APPLICATIONS",
  SET_RELOAD_TABLE_COMMON = "LKP/SCHEDULE_DELIVERY/SET_RELOAD_TABLE_COMMON",
  SET_RELOAD_ALL_TABLES = "LKP/SCHEDULE_DELIVERY/SET_RELOAD_ALL_TABLES",
  // GET_POSSIBLE_OPTIONS = "LKP/SCHEDULE_DELIVERY/GET_POSSIBLE_OPTIONS",
  // SET_POSSIBLE_OPTIONS = "LKP/SCHEDULE_DELIVERY/SET_POSSIBLE_OPTIONS",
  SET_APPLICATION_ID_UPDATE = "LKP/SCHEDULE_DELIVERY/SET_APPLICATION_ID_UPDATE",
  LOADING_UPSERT_APPLICATION = "LKP/SCHEDULE_DELIVERY/LOADING_UPSERT_APPLICATION",
}

export const scheduleDeliveryActions = {
  setPeriod: (payload: IPeriodSchedule) =>
    ({
      type: SCHEDULE_DELIVERY_ACTIONS.SET_PERIOD,
      payload,
    } as const),
  loading: (payload: boolean) =>
    ({
      type: SCHEDULE_DELIVERY_ACTIONS.LOADING,
      payload,
    } as const),
    loadingUpsertApplication: (payload: boolean) =>
      ({
        type: SCHEDULE_DELIVERY_ACTIONS.LOADING_UPSERT_APPLICATION,
        payload,
      } as const),
  setInitialModalValue: (payload: null | IScheduleInitialModalContent) =>
    ({
      type: SCHEDULE_DELIVERY_ACTIONS.SET_INITIAL_MODAL_VALUE,
      payload,
    } as const),
  setNewModalValue: (payload: null | IScheduleInitialModalContent) =>
    ({
      type: SCHEDULE_DELIVERY_ACTIONS.SET_NEW_MODAL_VALUE,
      payload,
    } as const),
  setReloadConditions: (payload: boolean) =>
    ({
      type: SCHEDULE_DELIVERY_ACTIONS.SET_RELOAD_TABLE_CONDITIONS,
      payload,
    } as const),
  setReloadApplications: (payload: boolean) =>
    ({
      type: SCHEDULE_DELIVERY_ACTIONS.SET_RELOAD_TABLE_APPLICATIONS,
      payload,
    } as const),
  setReloadCommon: (payload: boolean) =>
    ({
      type: SCHEDULE_DELIVERY_ACTIONS.SET_RELOAD_TABLE_COMMON,
      payload,
    } as const),
  setReloadAllTables: (payload: boolean) =>
    ({
      type: SCHEDULE_DELIVERY_ACTIONS.SET_RELOAD_ALL_TABLES,
      payload,
    } as const),
  // getPossibleOptions: (payload: string) =>
  //   ({
  //     type: SCHEDULE_DELIVERY_ACTIONS.GET_POSSIBLE_OPTIONS,
  //     payload,
  //   } as const),
  // setPossibleOptions: (payload: IPossibleOptions[]) =>
  //   ({
  //     type: SCHEDULE_DELIVERY_ACTIONS.SET_POSSIBLE_OPTIONS,
  //     payload,
  //   } as const),
  setSdApplicationIdUpdateTbl: (payload: string) =>
    ({
      type: SCHEDULE_DELIVERY_ACTIONS.SET_APPLICATION_ID_UPDATE,
      payload,
    } as const),
};

export type ScheduleDeliveryActionsType = InferActionsTypes<
  typeof scheduleDeliveryActions
>;
