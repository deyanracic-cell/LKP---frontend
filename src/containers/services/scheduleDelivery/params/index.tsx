import { useState, useEffect, useCallback } from "react";
import { ParamsScheduleDeliveryForm } from "components/services/scheduleDelivery/params";
import { useSelector } from "react-redux";
import {
  IParamsScheduleDeliveryContainerProps,
  IAvailableStores,
  DateFormat,
  IPeriodString,
} from "types";
import { commonActions, scheduleDeliveryActions } from "redux/actions";
import { openNotification } from "modules/common";
import { Form } from "antd";
import { IRootState } from "redux/reducers/state";
import { useAppDispatch } from "redux/store";
import dayjs from "dayjs";

export const ParamsScheduleDeliveryContainer: React.FC<
  IParamsScheduleDeliveryContainerProps
> = (props) => {
  const dispatch = useAppDispatch();
  const stateCommon = useSelector((state: IRootState) => state.common);
  const period = useSelector((state: IRootState) => state.schedule.period);

  const [newStartDate, setNewStartDate] = useState(period.startDate);
  const [newEndDate, setNewEndDate] = useState(period.endDate);
  const [newChkStores, setCheckStoresValue] = useState([""]);
  const [needReload, setNeedReload] = useState(false);

  const [form] = Form.useForm();

  useEffect(() => {
    const stores = stateCommon.filterStores.map((param) => param.id);
    form.setFieldsValue({
      stores: stores,
    });
    setCheckStoresValue(stores);
    if (needReload) {
      applyParameters();
      setNeedReload(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [form, needReload, stateCommon.filterStores]);

  useEffect(() => {
    setNewStartDate(period.startDate);
    setNewEndDate(period.endDate);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [period]);

  const applyParameters = useCallback(() => {
    const tableContent: IAvailableStores[] = [];
    stateCommon.filterStores.forEach((element: IAvailableStores) => {
      if (newChkStores.includes(element.id)) tableContent.push(element);
    });
    if (tableContent.length === 0) {
      openNotification("error", "Ошибка", "Не выбраны магазины!");
      return;
    }
    dispatch(commonActions.loadCheckStores(tableContent));
    dispatch(
      scheduleDeliveryActions.setPeriod({
        startDate: newStartDate,
        endDate: newEndDate,
      } as IPeriodString)
    );
    props.setParametersVisible(false);
    dispatch(scheduleDeliveryActions.setReloadAllTables(true));
  }, [
    dispatch,
    newChkStores,
    newEndDate,
    newStartDate,
    props,
    stateCommon.filterStores,
  ]);

  const datePickerOnChangeHandler = (date: any, dateString: string[]) => {
    if (date === null) {
      setNewStartDate(period.startDate);
      setNewEndDate(period.endDate);
    } else {
      setNewStartDate(dateString[0]);
      setNewEndDate(dateString[1]);
    }
  };

  const setDefaultParameters = () => {
    form.setFieldsValue({
      period: [dayjs(period.startDate, DateFormat.toStringDD), dayjs(period.endDate, DateFormat.toStringDD)],
      formats: stateCommon.availableFormats.map((param) => param.id),
      cities: stateCommon.availableCities.map((param) => param.id),
      stores: stateCommon.availableStores.map((param) => param.id),
    });
    setCheckStoresValue(stateCommon.availableStores.map((param) => param.id));
    dispatch(commonActions.loadFilterStores(stateCommon.availableStores));
    setNeedReload(true);
  };
  return (
    <ParamsScheduleDeliveryForm
      form={form}
      parametersVisible={props.parametersVisible}
      setParametersVisible={props.setParametersVisible}
      period={period}
      stateCommon={stateCommon}
      applyParameters={applyParameters}
      datePickerOnChangeHandler={datePickerOnChangeHandler}
      setDefaultParameters={setDefaultParameters}
      formatsParamsValue={props.formatsParamsValue}
      setFormatsParamsValue={props.setFormatsParamsValue}
      citiesParamsValue={props.citiesParamsValue}
      setCitiesParamsValue={props.setCitiesParamsValue}
      setCheckStoresValue={setCheckStoresValue}
    />
  );
};

export default ParamsScheduleDeliveryContainer;
