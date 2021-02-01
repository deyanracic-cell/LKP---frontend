import React from 'react';
import { Provider } from 'react-redux';
import store from './redux/store';
import AppContainer from 'containers/app'
import './App.css';
import { BrowserRouter } from 'react-router-dom';


const App: React.FC = () => {
  return <BrowserRouter>
    <Provider store={store}>
      <AppContainer />
    </Provider>
  </BrowserRouter>
}

export default App;
