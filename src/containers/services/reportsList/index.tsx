import { useSelector } from 'react-redux';

import { authorizedServices, Services } from 'base/router';
import { ReportsListForm } from 'components/services/reportsList';
import { IRootState } from 'redux/reducers/state';

export const ReportsListContainer = () => {
    const user = useSelector((state: IRootState) => state.user);
    const authServices = authorizedServices(user?.roles || []);

    if (!user.currentSupplier?.value || !authServices.has(Services.undersupplyReport)) {
        return null;
    }

    return <ReportsListForm />;
};
