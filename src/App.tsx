import React from "react"
import { Provider } from "react-redux"
import store from "redux/store"
import { AppContainer } from "containers/app"
import { BrowserRouter } from "react-router-dom"
import GoogleFontLoader from "react-google-font-loader"
// import 'antd/dist/reset.css';
import "./App.css"
import "./index.css"
import supportedBrowsers from "supportedBrowsers"
import { Result } from "antd"

const App: React.FC = () => {
    let block = (
        <Result
            status="500"
            title="Пожалуйста, обновите браузер"
            subTitle={`Ваша версия браузера ${
                navigator.userAgent
            } не поддерживается. `}
        />
    )
    if (supportedBrowsers.test(navigator.userAgent)) {
        block = (
            <>
                <GoogleFontLoader
                    fonts={[
                        {
                            font: "Lato",
                            // font: 'Circe',
                            weights: [400, 700],
                        },
                        {
                            font: "Evolventa",
                            weights: [400, 700],
                        },
                    ]}
                    subsets={["cyrillic-ext"]}
                />
                <Provider store={store}>
                    <BrowserRouter>
                        {/* <ConnectedRouter history={history}> */}
                        <AppContainer />
                        {/* </ConnectedRouter> */}
                    </BrowserRouter>
                </Provider>
            </>
        )
    }
    return block
}

export default App
