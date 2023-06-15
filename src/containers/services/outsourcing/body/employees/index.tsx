import { Fragment, useEffect, useState } from "react";
import { Col, Row, Tabs } from "antd";
import { IOutsourcingApplicationsContainerProps } from "types";
import { useSelector } from "react-redux";
import { IRootState } from "redux/reducers/state";
import { useAppDispatch } from "redux/store";
import { outsourcingApi } from "api/outsourcing/api";
import { getWeekDay } from "modules/weeksday";
import { IOutsourcingApplications, IOutsourcingApplicationsTableRow } from "api/outsourcing/types";
import { OutsourcingApplicationsComponent } from "components/services/outsourcing/body/applications";
import { outsourcingActions } from "redux/actions";
import moment from "moment";
import { OutsourcingEmployeesComponent } from "components/services/outsourcing/body/employees";

export const OutsourcingEmployeesContainer: React.FC = () => {
  const dispatch = useAppDispatch();
  const stateOutsourcing = useSelector(
    (state: IRootState) => state.outsourcing
  );
  const stateCommon = useSelector((state: IRootState) => state.common);
  const currentSupplier = useSelector(
    (state: IRootState) => state.user.currentSupplier
  );

  const {
    data: dataApi,
    refetch: refreshTableEmployees,
    isFetching: loadingEmployees,
  } = outsourcingApi.endpoints.getOtsourcingEmployees.useQuery({
    supplierCode: currentSupplier.id,
    stores:
      stateCommon.checkStores.length !== stateCommon.availableStores.length
        ? stateCommon.checkStores.map((param) => param.id).join(",")
        : "None",
  });

  useEffect(() => {
    if (stateOutsourcing.reloadEmployees) {
      refreshTableEmployees();
      dispatch(outsourcingActions.setReloadEmployees(false));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stateOutsourcing.reloadEmployees]);

  useEffect(() => {
    console.log(dataApi)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dataApi]);

  return (
    <OutsourcingEmployeesComponent
      tableContent={dataApi ? dataApi.tableContent : []}
      loading={loadingEmployees}
      filterListCity={dataApi ? dataApi.city : []}
    />
  );
};
