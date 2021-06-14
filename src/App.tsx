import React from 'react'
import { Provider } from 'react-redux'
import store from 'redux/store'
import AppContainer from 'containers/app'
import { BrowserRouter } from 'react-router-dom'
import { history } from 'redux/store'
import './App.css'
import { ConnectedRouter } from 'connected-react-router'

const App: React.FC = () => {
    return (
        <Provider store={store}>
            <BrowserRouter>
                <ConnectedRouter history={history}>
                    <AppContainer />
                </ConnectedRouter>
            </BrowserRouter>
        </Provider>
    )
}

export default App
