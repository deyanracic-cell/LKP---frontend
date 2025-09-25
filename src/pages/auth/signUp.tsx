import { Spin } from 'antd';
import { authApi } from 'api/auth/api';
import ServiceAvailability from 'components/serviceAvailability/serviceAvailability';

import { SignUpContainer } from 'containers/auth/signUp';

const SignUpPage = () => {
    const { data, isFetching, isSuccess, isError } = authApi.endpoints.checkBitrixPortal.useQuery();
    const isBitrixAvailable = isSuccess && data?.resultCode === 0;

    if (isFetching) {
        return <Spin spinning style={{ width: '100%' }} />;
    }

    if (isError || !isBitrixAvailable) {
        return <ServiceAvailability title="Извините, сервис Битрикс недоступен" />;
    }

    return <SignUpContainer />;
};

export default SignUpPage;
