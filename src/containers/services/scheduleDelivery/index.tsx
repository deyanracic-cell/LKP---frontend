import React, { useState, useEffect } from "react";
import PageHeaderScheduleDeliveryContainer from "containers/services/scheduleDelivery/header";
import { IRootState } from "redux/reducers/state";
import "./styles.css";
import { useSelector } from "react-redux";
import { commonActions, scheduleDeliveryActions } from "redux/actions";
import { TabsScheduleDeliveryContainer } from "containers/services/scheduleDelivery/body";
import { Spin } from "antd";
import { SettingsScheduleDeliveryContainer } from "./settings";
import { useAppDispatch } from "redux/store";
import { ModalParamsShopsContainer } from "containers/main/modalParamsShop";
import { IPeriod, IPeriodString } from "types";

export const ScheduleDeliveryContainer: React.FC = () => {
  const dispatch = useAppDispatch();
  const [parametersVisible, setParametersVisible] = useState(false);
  const [settingsVisible, setSettingsVisible] = useState(false);
  const stateScheduleLoading = useSelector(
    (state: IRootState) => state.schedule.loading
  );
  const stateSchedulePeriod = useSelector(
    (state: IRootState) => state.schedule.period
  );

  const [formatsParamsValue, setFormatsParamsValue] = useState(false);
  const [citiesParamsValue, setCitiesParamsValue] = useState(false);
  const [activeTab, setActiveTab] = useState("schedule");
  const [visibleModalCancel, setVisibleModalCancel] = useState(false);

  const refreshTbls = () => {
    dispatch(scheduleDeliveryActions.setReloadAllTables(true));
  };

  // useEffect(() => {
  //   dispatch(
  //     commonActions.getFilterStores({
  //       formats: formatsParamsValue,
  //       cities: citiesParamsValue,
  //     })
  //   );
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [formatsParamsValue, citiesParamsValue, dispatch]);

  const [title, setTitle] = useState("");
  const [needSetDefaultParams, setNeedSetDefaultParams] = useState(false);
  const [visibleModalChg, setVisibleModalChg] = useState(false);

  const handleClickAddConditions = (event: any) => {
    switch (event.key) {
      case "add":
        setNeedSetDefaultParams(true);
        setVisibleModalChg(true);
        setTitle("Добавить график поставки");
        break;
      case "del":
        setVisibleModalCancel(true);
        break;
      default:
        break;
    }
  };

  const applyParameters = (period: IPeriodString) => {
    dispatch(scheduleDeliveryActions.setPeriod(period));
    dispatch(scheduleDeliveryActions.setReloadAllTables(true));
  };

  return (
    <div id="div-common" className="div-table">
      <Spin size="large" spinning={stateScheduleLoading}>
        <PageHeaderScheduleDeliveryContainer
          setParametersVisible={setParametersVisible}
          setSettingsVisible={setSettingsVisible}
          refreshTbls={refreshTbls}
          activeTab={activeTab}
          handleClickAddConditions={handleClickAddConditions}
        />
        <ModalParamsShopsContainer
          parametersVisible={parametersVisible}
          setParametersVisible={setParametersVisible}
          formatsParamsValue={formatsParamsValue}
          setFormatsParamsValue={setFormatsParamsValue}
          citiesParamsValue={citiesParamsValue}
          setCitiesParamsValue={setCitiesParamsValue}
          period={stateSchedulePeriod}
          applyParameters={applyParameters}
          periodVisible={false}
        />
        <SettingsScheduleDeliveryContainer
          settingsVisible={settingsVisible}
          setSettingsVisible={setSettingsVisible}
        />
        <TabsScheduleDeliveryContainer
          setActiveTab={setActiveTab}
          activeTab={activeTab}
          title={title}
          setTitle={setTitle}
          needSetDefaultParams={needSetDefaultParams}
          setNeedSetDefaultParams={setNeedSetDefaultParams}
          visibleModalChg={visibleModalChg}
          setVisibleModalChg={setVisibleModalChg}
          visibleModalCancel={visibleModalCancel}
          setVisibleModalCancel={setVisibleModalCancel}
        />
      </Spin>
    </div>
  );
};
