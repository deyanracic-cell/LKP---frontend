import React, { useState, useEffect, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { IRootState } from "redux/reducers/state";
import { useFetch } from "hooks";
// import { WARES_GROUPS_GET } from "modules/endpoints";
import { checkFetchResponse, openNotification } from "modules/common";
import moment from "moment";
// import { IWaresGroupsResponse, IWaresGroupsApi } from "types";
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
  // const [loading, setLoading] = useState(false);
  // const [waresGroups, setWaresGroups] = useState([] as IWaresGroupsResponse[]);

  // const {
  //   response: waresGroupsResponse,
  //   performFetch: waresGroupsPerformFetch,
  // } = useFetch(WARES_GROUPS_GET);

  const { data: waresGroups, isFetching: loading, refetch: reLoadWaresGroups } =
    priceChangeApi.endpoints.getWaresGroups.useQuery({supplierId: currentSupplier.id, showDisabled: priceChangeState.waresGroupDisabled})


  useEffect(() => {
    if (priceChangeState.reLoadApplications) {
      reLoadWaresGroups();
      dispatch(priceChangeActions.reLoadWaresgroups(false));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [priceChangeState.reLoadApplications]);

  // useEffect(() => {
  //   reLoad();
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [currentSupplier, priceChangeState.waresGroupDisabled]);

  // const reLoad = useCallback(() => {
  //   setLoading(true);
  //   waresGroupsPerformFetch({
  //     parameters: { supplierId: currentSupplier.id },
  //     query: { showDisabled: priceChangeState.waresGroupDisabled },
  //   });
  // }, [
  //   currentSupplier.id,
  //   priceChangeState.waresGroupDisabled,
  //   waresGroupsPerformFetch,
  // ]);

  // useEffect(() => {
  //   const checkResult = checkFetchResponse(waresGroupsResponse);
  //   if (checkResult.loading) return;
  //   if (checkResult.error) {
  //     setLoading(false);
  //     openNotification(
  //       "error",
  //       "Ошибка получения списка доступных товарных групп",
  //       checkResult.message
  //     );
  //     return;
  //   }
  //   if (checkResult.data === undefined) return;
  //   const data = checkResult.data as IWaresGroupsApi[];
  //   setWaresGroups(getTableContent(data));
  //   setLoading(false);
  // }, [waresGroupsResponse]);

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
