import { OutsourcingInfoForm } from "components/services/outsourcing/outsourcingInfo";
import React, { Fragment } from "react";
import { useSelector } from "react-redux";
import { IRootState } from "redux/reducers/state";

export const OutsourcingInfoContainer: React.FC = () => {
  const user = useSelector((state: IRootState) => state.user);
  return (
    <Fragment>
      {user.currentSupplier.value && <OutsourcingInfoForm user={user} />}
    </Fragment>
  );
};
