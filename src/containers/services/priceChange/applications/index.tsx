import React, { useEffect, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { IRootState } from "redux/reducers/state";
import { ApplicationsComponent } from "components/services/priceChange/applications";
import { IApplications} from "types";
import { priceChangeActions } from "redux/actions";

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
