import React, { useEffect, useCallback } from "react";
import { useSelector } from "react-redux";
import { IRootState } from "redux/reducers/state";
import { ApplicationsComponent } from "components/services/priceChange/applications";
import { priceChangeActions } from "redux/actions";
import scrollIntoView from "scroll-into-view";
import { priceChangeApi } from "api/priceChange/api";
import { IApplications } from "api/priceChange/types";
import { useAppDispatch } from "redux/store";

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

  useEffect(() => {
    if (priceChangeState.reLoadApplications) {
      reLoadApplications();
      dispatch(priceChangeActions.reLoadApplications(false));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentSupplier, priceChangeState.reLoadApplications]);

  useEffect(() => {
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

  return (
    <ApplicationsComponent
      loading={loadingApplications}
      data={applications ? applications.tableContent : []}
      rowOnClick={rowOnClick}
      expandedRowKeys={priceChangeState.expandedRowKeys}
      onExpand={onExpand}
      editApplicationId={priceChangeState.editApplicationId}
    />
  );
};
