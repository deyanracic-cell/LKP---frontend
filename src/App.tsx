import React from 'react'
import { Provider } from 'react-redux'
import store from 'redux/store'
import AppContainer from 'containers/app'
import { BrowserRouter, Router } from 'react-router-dom'
import { history } from 'redux/store'
import './App.css'


const App: React.FC = () => {
  return <Provider store={store}>
      <BrowserRouter>
        <Router history={history}>
          <AppContainer />
        </Router>
      </BrowserRouter>
    </Provider>
}        
        
export default App
