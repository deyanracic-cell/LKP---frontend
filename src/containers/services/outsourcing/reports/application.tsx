import React from 'react';
import { useSelector } from 'react-redux';

import OutsourcingApplicationForm from 'components/services/outsourcing/reports/application';
import { IRootState } from 'redux/reducers/state';

const OutsourcingApplicationsContainer = () => {
    const user = useSelector((state: IRootState) => state.user);

    return user.currentSupplier.value ? <OutsourcingApplicationForm /> : null;
};

export default OutsourcingApplicationsContainer;
