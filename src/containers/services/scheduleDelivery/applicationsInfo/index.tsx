import React, { Fragment } from "react";
import { useSelector } from "react-redux";
import { IRootState } from "redux/reducers/state";
import ApplicationsInfoForm from "components/services/scheduleDelivery/applicationsInfo";

export const ScheduleApplicationsInfoContainer: React.FC = () => {
  const user = useSelector((state: IRootState) => state.user);
  return (
    <Fragment>
      {user.currentSupplier.value && <ApplicationsInfoForm user={user} />}
    </Fragment>
  );
};
