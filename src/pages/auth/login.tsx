import { shallowEqual, useSelector } from 'react-redux';

import ServiceAvailability from 'components/serviceAvailability/serviceAvailability';
import { selectUserState } from 'selectors/layout';

import LoginContainer from 'containers/auth/login';
import PhoneContainer from 'containers/auth/phone';

const LoginPage = () => {
    const userState = useSelector(selectUserState, shallowEqual);

    if (!userState?.isAvailable1C) {
        return <ServiceAvailability title="Извините, сервис 1С недоступен" />;
    }

    return userState && userState.unauth.showPhone === true ? (
        <PhoneContainer />
    ) : (
        <LoginContainer />
    );
};

export default LoginPage;
