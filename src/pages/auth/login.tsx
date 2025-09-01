import { shallowEqual, useSelector } from 'react-redux';

import { Layout, Result } from 'antd';
import { selectUserState } from 'selectors/layout';

import LoginContainer from 'containers/auth/login';
import PhoneContainer from 'containers/auth/phone';

import './styles.css';

const { Content } = Layout;

const LoginPage = () => {
    const userState = useSelector(selectUserState, shallowEqual);

    if (!userState?.isAvailable1C) {
        return (
            <Layout>
                <Content className="Login__error_wrapper">
                    <Result
                        status="500"
                        title="Извините, сервис 1С недоступен"
                        subTitle="Попробуйте позднее. Либо обратитесь в тех. поддержку"
                    />
                </Content>
            </Layout>
        );
    }

    return userState && userState.unauth.showPhone === true ? (
        <PhoneContainer />
    ) : (
        <LoginContainer />
    );
};

export default LoginPage;
