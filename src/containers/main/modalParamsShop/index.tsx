import { useState, useEffect, useCallback } from "react";
import { useSelector } from "react-redux";
import { IAvailableStores, IPeriod, IPeriodString } from "types";
import { commonActions } from "redux/actions";
import { openNotification } from "modules/common";
import { Form } from "antd";
import { IRootState } from "redux/reducers/state";
import { useAppDispatch } from "redux/store";
import { ModalParamsShopsComponent } from "components/main/modalParamsShop";

interface Props {
  parametersVisible: boolean;
  setParametersVisible: (visible: boolean) => void;
  formatsParamsValue: any;
  setFormatsParamsValue: (value: any) => void;
  citiesParamsValue: any;
  setCitiesParamsValue: (value: any) => void;
  period: IPeriodString;
  applyParameters: (period: IPeriod) => void;
  periodVisible: boolean;
}
export const ModalParamsShopsContainer: React.FC<Props> = (props) => {
  const dispatch = useAppDispatch();
  const stateCommon = useSelector((state: IRootState) => state.common);

  const [newStartDate, setNewStartDate] = useState(props.period.startDate);
  const [newEndDate, setNewEndDate] = useState(props.period.endDate);
  const [newChkStores, setCheckStoresValue] = useState([""]);
  const [needReload, setNeedReload] = useState(false);

  const [form] = Form.useForm();

  useEffect(() => {
    dispatch(
      commonActions.getFilterStores({
        formats: props.formatsParamsValue,
        cities: props.citiesParamsValue,
      })
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props.formatsParamsValue, props.citiesParamsValue, dispatch]);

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
    setNewStartDate(props.period.startDate);
    setNewEndDate(props.period.endDate);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props.period]);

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
    props.setParametersVisible(false);
    props.applyParameters({
      startDate: newStartDate,
      endDate: newEndDate,
    });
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
      setNewStartDate(props.period.startDate);
      setNewEndDate(props.period.endDate);
    } else {
      setNewStartDate({ dayjs: date[0], dateString: dateString[0] });
      setNewEndDate({ dayjs: date[1], dateString: dateString[1] });
    }
  };

  const setDefaultParameters = () => {
    form.setFieldsValue({
      period: [props.period.startDate.dayjs, props.period.endDate.dayjs],
      formats: stateCommon.availableFormats.map((param) => param.id),
      cities: stateCommon.availableCities.map((param) => param.id),
      stores: stateCommon.availableStores.map((param) => param.id),
    });
    setCheckStoresValue(stateCommon.availableStores.map((param) => param.id));
    dispatch(commonActions.loadFilterStores(stateCommon.availableStores));
    setNeedReload(true);
  };
  return (
    <ModalParamsShopsComponent
      form={form}
      parametersVisible={props.parametersVisible}
      setParametersVisible={props.setParametersVisible}
      period={props.period}
      stateCommon={stateCommon}
      applyParameters={applyParameters}
      datePickerOnChangeHandler={datePickerOnChangeHandler}
      setDefaultParameters={setDefaultParameters}
      formatsParamsValue={props.formatsParamsValue}
      setFormatsParamsValue={props.setFormatsParamsValue}
      citiesParamsValue={props.citiesParamsValue}
      setCitiesParamsValue={props.setCitiesParamsValue}
      setCheckStoresValue={setCheckStoresValue}
      periodVisible={props.periodVisible}
    />
  );
};
