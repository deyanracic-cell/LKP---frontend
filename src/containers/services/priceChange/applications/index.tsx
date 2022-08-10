import React, { useState, useEffect, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { IRootState } from "redux/reducers/state";
import { useFetch } from "hooks";
import { APPLICATIONS_GET } from "modules/endpoints";
import { checkFetchResponse, openNotification } from "modules/common";
import moment from "moment";
import { ApplicationsComponent } from "components/services/priceChange/applications";
import { IApplications, IApplicationsApi, IApplicationsColumn } from "types";
import { priceChangeActions } from "redux/actions";

export const ApplicationsContainer: React.FC = () => {
  const dispatch = useDispatch();
  const currentSupplier = useSelector(
    (state: IRootState) => state.user.currentSupplier
  );
  const priceChangeState = useSelector(
    (state: IRootState) => state.priceChange
  );
  const [loading, setLoading] = useState(false);
  const [applications, setApplications] = useState([] as IApplications[]);

  // const {
  //   response: applicationsResponse,
  //   performFetch: applicationsPerformFetch,
  // } = useFetch(APPLICATIONS_GET);

  // const getTableContent = (data: IApplicationsApi[]) => {
  //   //собираем в древоводиный массив
  //   const tableContent: IApplications[] = data.reduce(
  //     (a: IApplications[], c: IApplicationsApi) => {
  //       let children: IApplicationsColumn = {
  //         key: c.id,
  //         name: c.name,
  //         number: c.number,
  //         date: moment(c.date, moment.ISO_8601).format("DD.MM.YYYY"),
  //         applicationId: c.id,
  //       };
  //       const index = a.findIndex((i: IApplications) => i.key === c.status.id);
  //       if (index > -1) {
  //         a[index].children.push(children);
  //       } else {
  //         let parent: IApplications = {
  //           key: c.status.id,
  //           name: c.status.value,
  //           number: "",
  //           date: "",
  //           children: [children],
  //           applicationId: "",
  //         };
  //         a.push(parent);
  //       }
  //       return a;
  //     },
  //     []
  //   );
  //   return tableContent;
  // };

  useEffect(() => {
    if (priceChangeState.reLoadApplications) {
      // setLoading(true);
      dispatch(priceChangeActions.loadingApplication(true));
      dispatch(priceChangeActions.getApplications(currentSupplier.id));
      // applicationsPerformFetch({
      //   parameters: { supplierId: currentSupplier.id },
      // });
      dispatch(priceChangeActions.reLoadApplications(false));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentSupplier, priceChangeState.reLoadApplications]);

  // useEffect(() => {
  //   const checkResult = checkFetchResponse(applicationsResponse);
  //   if (checkResult.loading) return;
  //   if (checkResult.error) {
  //     setLoading(false);
  //     openNotification(
  //       "error",
  //       "Ошибка получения списка заявок на переоценку",
  //       checkResult.message
  //     );
  //     return;
  //   }
  //   if (checkResult.data === undefined) return;
  //   const data = checkResult.data as IApplicationsApi[];
  //   setApplications(getTableContent(data));
  //   setLoading(false);
  // }, [applicationsResponse]);

  const rowOnClick = useCallback(
    (record: IApplications, rowIndex: number) => {
      if (!record.applicationId) {
        return false;
      }
      dispatch(priceChangeActions.setEditApplicationID(record.applicationId));
      dispatch(priceChangeActions.setViewApplicationAdd(true));
    },
    [dispatch]
  );

  return (
    <ApplicationsComponent
      loading={priceChangeState.loadingApplications}
      data={priceChangeState.applications}
      rowOnClick={rowOnClick}
    />
  );
};
