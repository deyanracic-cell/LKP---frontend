import { useSelector } from 'react-redux';

import { ReportsListForm } from 'components/services/reportsList';
import { IRootState } from 'redux/reducers/state';

export const ReportsListContainer = () => {
    const user = useSelector((state: IRootState) => state.user);

    if (!user.currentSupplier?.value) {
        return null;
    }

    return <ReportsListForm />;
};
