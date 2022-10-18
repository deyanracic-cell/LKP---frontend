import React, { useEffect, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { IRootState } from "redux/reducers/state";
import { WaresGroupsComponent } from "components/services/priceChange/waresGroups";
import { priceChangeActions } from "redux/actions";
import { priceChangeApi } from "api/priceChange/api";
import { IWaresGroupsResponse } from "api/priceChange/types";

export const WaresGroupsContainer: React.FC = () => {
  const dispatch = useDispatch();
  const currentSupplier = useSelector(
    (state: IRootState) => state.user.currentSupplier
  );
  const priceChangeState = useSelector(
    (state: IRootState) => state.priceChange
  );

  const {
    data: waresGroups,
    isFetching: loading,
    refetch: reLoadWaresGroups,
  } = priceChangeApi.endpoints.getWaresGroups.useQuery({
    supplierId: currentSupplier.id,
    showDisabled: priceChangeState.waresGroupDisabled,
  });

  useEffect(() => {
    if (priceChangeState.reLoadApplications) {
      reLoadWaresGroups();
      dispatch(priceChangeActions.reLoadWaresgroups(false));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [priceChangeState.reLoadApplications]);

  const rowOnClick = useCallback(
    (record: IWaresGroupsResponse) => {
      dispatch(
        priceChangeActions.setWaresGroup({ id: record.id, value: record.name })
      );
    },
    [dispatch]
  );

  return (
    <WaresGroupsComponent
      loading={loading}
      data={waresGroups ? waresGroups : []}
      rowOnClick={rowOnClick}
      waresGroupState={priceChangeState.waresGroup}
    />
  );
};
