import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';

import { Result } from 'antd';
import store from 'redux/store';
import supportedBrowsers from 'supportedBrowsers';

import { AppContainer } from 'containers/app';

import './index.css';
import './App.css';

const App = () => {
    const isSupported = supportedBrowsers.test(navigator.userAgent);

    return isSupported ? (
        <Provider store={store}>
            <BrowserRouter>
                <AppContainer />
            </BrowserRouter>
        </Provider>
    ) : (
        <Result
            status="500"
            title="Пожалуйста, обновите браузер"
            subTitle={`Ваша версия браузера ${navigator.userAgent} не поддерживается.`}
        />
    );
};

export default App;
