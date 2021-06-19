import React from 'react'
import { Provider } from 'react-redux'
import store from 'redux/store'
import AppContainer from 'containers/app'
import { BrowserRouter } from 'react-router-dom'
import { history } from 'redux/store'
import { ConnectedRouter } from 'connected-react-router'
import GoogleFontLoader from 'react-google-font-loader'
import './App.css'

// const App: React.FC = () => {
//     return (
//         <Provider store={store}>
//             <BrowserRouter>
//                 <ConnectedRouter history={history}>
//                     <AppContainer />
//                 </ConnectedRouter>
//             </BrowserRouter>
//         </Provider>
//     )
// }
const App: React.FC = () => {
    return (
        <>
            <GoogleFontLoader
                fonts={[
                    {
                        font: 'Lato',
                        weights: [200, 400],
                    },
                    {
                        font: 'Roboto',
                        weights: [300, 700],
                    },
                ]}
                subsets={['cyrillic-ext']}
            />
            <Provider store={store}>
                <BrowserRouter>
                    <ConnectedRouter history={history}>
                        <AppContainer />
                    </ConnectedRouter>
                </BrowserRouter>
            </Provider>
        </>
    )
}

export default App
