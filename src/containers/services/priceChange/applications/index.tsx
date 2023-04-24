import React, { useEffect, useCallback, useState } from "react";
import { useSelector } from "react-redux";
import { IRootState } from "redux/reducers/state";
import { ApplicationsComponent } from "components/services/priceChange/applications";
import { priceChangeActions } from "redux/actions";
import scrollIntoView from "scroll-into-view";
import { priceChangeApi } from "api/priceChange/api";
import { IApplications, IApplicationsResponse } from "api/priceChange/types";
import { useAppDispatch } from "redux/store";
import { getTableContent } from "api/priceChange/util";
import moment from "moment";

export const ApplicationsContainer: React.FC = () => {
  const dispatch = useAppDispatch();
  const currentSupplier = useSelector(
    (state: IRootState) => state.user.currentSupplier
  );
  const priceChangeState = useSelector(
    (state: IRootState) => state.priceChange
  );

  const {
    data: applications,
    isFetching: loadingApplications,
    refetch: reLoadApplications,
  } = priceChangeApi.endpoints.getApplicationsPriceChange.useQuery({
    supplierId: currentSupplier.id,
  });
  const [loading, setLoading] = useState(false);

  const [applicationsState, setApplicationsState] = useState(
    [] as IApplications[]
  );

  useEffect(() => {
    if (priceChangeState.reLoadApplications) {
      reLoadApplications();
      dispatch(priceChangeActions.reLoadApplications(false));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentSupplier, priceChangeState.reLoadApplications]);

  useEffect(() => {
    setApplicationsState(
      applications?.tableContent ? applications?.tableContent : []
    );
    //@ts-ignore
    scrollIntoView(document.querySelector(".scroll-to-row"), {
      align: {
        top: 0,
      },
    });
  }, [applications]);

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

  const confirmSearch = useCallback(
    (value: string, field: string) => {
      setLoading(true)
      if (!value) {
        setApplicationsState(
          applications?.tableContent ? applications?.tableContent : []
        );
      } else {
        const filterDataApi = applications?.dataApi.filter((a) => {
          //@ts-ignore
          return a[field].toUpperCase().includes(value.toUpperCase());
        });
        setApplicationsState(
          filterDataApi ? getTableContent(filterDataApi) : []
        );
      }
      setLoading(false)
    },
    [applications?.dataApi, applications?.tableContent]
  );

  const onExpand = useCallback(
    (expanded: boolean, key: string) => {
      let newKeys: string[] = [];
      if (expanded) {
        newKeys = [...priceChangeState.expandedRowKeys, key];
      } else {
        newKeys = priceChangeState.expandedRowKeys.filter((i) => i !== key);
      }
      dispatch(priceChangeActions.setExpandedRowKeys(newKeys));
    },
    [dispatch, priceChangeState.expandedRowKeys]
  );
  

  const datePickerOnChangeHandler = useCallback(
    (date: any) => {    
      setLoading(true)  
      if (!date) {
        setApplicationsState(
          applications?.tableContent ? applications?.tableContent : []
        );
      } else {
        const filterDataApi = applications?.dataApi.filter((a) => {
          return moment(a.date, moment.ISO_8601).isBetween(date[0], date[1],
            "days",
            "[]");
        });
        setApplicationsState(
          filterDataApi ? getTableContent(filterDataApi) : []
        );
      }
      setLoading(false)
    },
    [applications?.dataApi, applications?.tableContent]
  );

  return (
    <ApplicationsComponent
      loading={loadingApplications}
      data={applicationsState}
      rowOnClick={rowOnClick}
      expandedRowKeys={priceChangeState.expandedRowKeys}
      onExpand={onExpand}
      editApplicationId={priceChangeState.editApplicationId}
      confirmSearch={confirmSearch}
      datePickerOnChangeHandler={datePickerOnChangeHandler}
    />
  );
};
