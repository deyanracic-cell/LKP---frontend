import React, { Fragment } from "react";
import { useSelector } from "react-redux";
import { IRootState } from "redux/reducers/state";
// import { UNDERSUPPLY_PENALTY_INFORMATION_SUPPLIER } from "modules/endpoints";
import { PenaltyInfoForm } from "components/services/undersupply/penaltyInfo";

export const PenaltyInfoContainer: React.FC = () => {
  const user = useSelector((state: IRootState) => state.user);

  return (
    <Fragment>
      {user.currentSupplier.value && (
        <PenaltyInfoForm
          user={user}
        />
      )}
    </Fragment>
  );
};
