import { useSelector } from 'react-redux';

import { OutsourcingPlanFactReportForm } from 'components/services/outsourcing/reports/planfact';
import { IRootState } from 'redux/reducers/state';

const OutsourcingPlanFactReportContainer = () => {
    const currentSupplier = useSelector((state: IRootState) => state.user.currentSupplier);

    return currentSupplier.value ? <OutsourcingPlanFactReportForm /> : null;
};

export default OutsourcingPlanFactReportContainer;
