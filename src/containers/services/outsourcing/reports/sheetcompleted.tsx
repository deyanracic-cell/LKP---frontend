import { useSelector } from 'react-redux';

import { OutsourcingSheetCompletedReportForm } from 'components/services/outsourcing/reports/sheetcompleted';
import { IRootState } from 'redux/reducers/state';

const OutsourcingSheetCompletedReportContainer = () => {
    const currentSupplier = useSelector((state: IRootState) => state.user.currentSupplier);

    return currentSupplier.value ? <OutsourcingSheetCompletedReportForm /> : null;
};

export default OutsourcingSheetCompletedReportContainer;
