import { OutsourcingSheetCompletedReportForm } from 'components/services/outsourcing/report/sheetcompleted'
import React, { Fragment } from "react";
import { useSelector } from "react-redux";
import { IRootState } from "redux/reducers/state";

const OutsourcingSheetCompletedReportContainer: React.FC = () => {
  const user = useSelector((state: IRootState) => state.user);
  return (
    <Fragment>
      {user.currentSupplier.value && <OutsourcingSheetCompletedReportForm />}
    </Fragment>
  );
};


export default OutsourcingSheetCompletedReportContainer