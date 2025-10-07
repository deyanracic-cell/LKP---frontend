import { Provider } from 'react-redux';

import { Result } from 'antd';
import store from 'redux/store';
import supportedBrowsers from 'utils/supportedBrowsers';

import AppContainer from './containers/app';

import './index.css';
import './App.css';

const App = () => {
    const isSupported = supportedBrowsers.test(navigator.userAgent);

    if (!isSupported) {
        return (
            <Result
                status="500"
                title="Пожалуйста, обновите браузер"
                subTitle={`Ваша версия браузера ${navigator.userAgent} не поддерживается.`}
            />
        );
    }

    return (
        <Provider store={store}>
            <AppContainer />
        </Provider>
    );
};

export default App;
