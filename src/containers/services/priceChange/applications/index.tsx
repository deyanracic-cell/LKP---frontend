import React, { useEffect, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { IRootState } from "redux/reducers/state";
import { ApplicationsComponent } from "components/services/priceChange/applications";
import { IApplications} from "types";
import { priceChangeActions } from "redux/actions";
import scrollIntoView from "scroll-into-view";

export const ApplicationsContainer: React.FC = () => {
  const dispatch = useDispatch();
  const currentSupplier = useSelector(
    (state: IRootState) => state.user.currentSupplier
  );
  const priceChangeState = useSelector(
    (state: IRootState) => state.priceChange
  );

  useEffect(() => {
    if (priceChangeState.reLoadApplications) {
      dispatch(priceChangeActions.loadingApplication(true));
      dispatch(priceChangeActions.getApplications(currentSupplier.id));
      dispatch(priceChangeActions.reLoadApplications(false));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentSupplier, priceChangeState.reLoadApplications]);

  useEffect(() => {
    //@ts-ignore
    scrollIntoView(document.querySelector('.scroll-to-row'), {
      align: {
        top: 0,
      },
    });

  }, [priceChangeState.applications]);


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
      let newKeys: string[] = []
      if (expanded){
        newKeys = [...priceChangeState.expandedRowKeys, key]
      }
      else{
        newKeys = priceChangeState.expandedRowKeys.filter((i)=> i !== key)
      }
      dispatch(priceChangeActions.setExpandedRowKeys(newKeys));
    },
    [dispatch, priceChangeState.expandedRowKeys]
  );

  return (
    <ApplicationsComponent
      loading={priceChangeState.loadingApplications}
      data={priceChangeState.applications}
      rowOnClick={rowOnClick}
      expandedRowKeys={priceChangeState.expandedRowKeys}
      onExpand={onExpand}
      editApplicationId={priceChangeState.editApplicationId}
    />
  );
};
