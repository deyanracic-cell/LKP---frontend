import React, { useState } from "react";
import { IRootState } from "redux/reducers/state";
import { useSelector } from "react-redux";
import { outsourcingActions } from "redux/actions";
import { Spin } from "antd";
import { useAppDispatch } from "redux/store";
import PageHeaderOutsourcingContainer from "./header";
import { TabsOutsourcingContainer } from "./body";
import { ModalParamsShopsContainer } from "containers/main/modalParamsShop";
import { IPeriod, IPeriodString } from "types";

export const OutsourcingContainer: React.FC = () => {
  const dispatch = useAppDispatch();
  const [parametersVisible, setParametersVisible] = useState(false);
  const stateOutsourcingLoading = useSelector(
    (state: IRootState) => state.outsourcing.loading
  );
  const stateOutsourcingPeriod = useSelector(
    (state: IRootState) => state.outsourcing.period
  );
  const stateCommon = useSelector((state: IRootState) => state.common);

  const [formatsParamsValue, setFormatsParamsValue] = useState(
    stateCommon.availableFormats.map((param) => param.id)
  );
  const [citiesParamsValue, setCitiesParamsValue] = useState(false);
  const [activeTab, setActiveTab] = useState("applications");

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

  const applyParameters = (period: IPeriodString) => {
    dispatch(outsourcingActions.setPeriod(period));
    dispatch(outsourcingActions.setReloadAllTables(true));
  };

  return (
    <div id="div-common" className="div-table">
      <Spin size="large" spinning={stateOutsourcingLoading}>
        <PageHeaderOutsourcingContainer
          setParametersVisible={setParametersVisible}
          refreshTbls={refreshTbls}
          activeTab={activeTab}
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
        <TabsOutsourcingContainer
          setActiveTab={setActiveTab}
          activeTab={activeTab}
        />
      </Spin>
    </div>
  );
};
