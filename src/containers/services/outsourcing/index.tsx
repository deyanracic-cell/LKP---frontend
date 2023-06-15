import React, { useState, useEffect } from "react";
import { IRootState } from "redux/reducers/state";
import { useSelector } from "react-redux";
import { commonActions, outsourcingActions } from "redux/actions";
import { Spin } from "antd";
import { useAppDispatch } from "redux/store";
import PageHeaderOutsourcingContainer from "./header";
import { TabsOutsourcingContainer } from "./body";
import { ModalParamsShopsContainer } from "containers/main/modalParamsShop";
import { IPeriod } from "types";

export const OutsourcingContainer: React.FC = () => {
  const dispatch = useAppDispatch();
  const [parametersVisible, setParametersVisible] = useState(false);
  const [settingsVisible, setSettingsVisible] = useState(false);
  const stateOutsourcingLoading = useSelector(
    (state: IRootState) => state.outsourcing.loading
  );
  const stateOutsourcingPeriod = useSelector(
    (state: IRootState) => state.outsourcing.period
  );
  const stateCommon = useSelector(
    (state: IRootState) => state.common
  );

  const [formatsParamsValue, setFormatsParamsValue] = useState(stateCommon.availableFormats.map((param) => param.id));
  const [citiesParamsValue, setCitiesParamsValue] = useState(false);
  const [activeTab, setActiveTab] = useState("application");
  const [visibleModalCancel, setVisibleModalCancel] = useState(false);

  const refreshTbls = () => {
    dispatch(outsourcingActions.setReloadAllTables(true));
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

  // const [title, setTitle] = useState("");
  // const [needSetDefaultParams, setNeedSetDefaultParams] = useState(false);
  // const [visibleModalChg, setVisibleModalChg] = useState(false);

  // const handleClickAddConditions = (event: any) => {
  //   switch (event.key) {
  //     case "add":
  //       setNeedSetDefaultParams(true);
  //       setVisibleModalChg(true);
  //       setTitle("Добавить график поставки");
  //       break;
  //     case "del":
  //       setVisibleModalCancel(true);
  //       break;
  //     default:
  //       break;
  //   }
  // };

  const applyParameters = (period: IPeriod) => {
    dispatch(outsourcingActions.setPeriod(period));
    dispatch(outsourcingActions.setReloadAllTables(true));
  };

  return (
    <div id="div-common" className="div-table">
      <Spin size="large" spinning={stateOutsourcingLoading}>
        <PageHeaderOutsourcingContainer
          setParametersVisible={setParametersVisible}
          // setSettingsVisible={setSettingsVisible}
          refreshTbls={refreshTbls}
          activeTab={activeTab}
          // handleClickAddConditions={handleClickAddConditions}
        />
        <ModalParamsShopsContainer
          parametersVisible={parametersVisible}
          setParametersVisible={setParametersVisible}
          formatsParamsValue={formatsParamsValue}
          setFormatsParamsValue={setFormatsParamsValue}
          citiesParamsValue={citiesParamsValue}
          setCitiesParamsValue={setCitiesParamsValue}
          period={stateOutsourcingPeriod}
          applyParameters={applyParameters}
          periodVisible={true}
        />
        {/* <ParamsScheduleDeliveryContainer
          parametersVisible={parametersVisible}
          setParametersVisible={setParametersVisible}
          formatsParamsValue={formatsParamsValue}
          setFormatsParamsValue={setFormatsParamsValue}
          citiesParamsValue={citiesParamsValue}
          setCitiesParamsValue={setCitiesParamsValue}
        />
        <SettingsScheduleDeliveryContainer
          settingsVisible={settingsVisible}
          setSettingsVisible={setSettingsVisible}
        /> */}
        <TabsOutsourcingContainer
          setActiveTab={setActiveTab}
          activeTab={activeTab}
          // title={title}
          // setTitle={setTitle}
          // needSetDefaultParams={needSetDefaultParams}
          // setNeedSetDefaultParams={setNeedSetDefaultParams}
          // visibleModalChg={visibleModalChg}
          // setVisibleModalChg={setVisibleModalChg}
          // visibleModalCancel={visibleModalCancel}
          // setVisibleModalCancel={setVisibleModalCancel}
        />
      </Spin>
    </div>
  );
};
