/* eslint-disable */

import { useSelector } from 'react-redux';
import { IRootState } from 'redux/reducers/state';
import { ServicesList } from 'components/services/servicesList';
import { authorizedServices } from 'base/router';

export const ServicesListContainer: React.FC = () => {
    const user = useSelector((state: IRootState) => state.user);
    // return <>{user.currentSupplier?.value && <ServicesList user={user} />}</>
    return <ServicesList user={user} />;
};
