import React, { useEffect } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import Routes from './routes/Routes';
import './styles/css/default.scss'

import { useDispatch } from 'react-redux';
import { AnyAction } from 'redux';
import { ThunkDispatch } from 'redux-thunk';

import { isRtlLanguage } from './helpers/isRtlLanguage';
import { useTranslation } from 'react-i18next';
import LoginPage from './containers/Auth';

function App() {

  const dispatch: ThunkDispatch<any, any, AnyAction> = useDispatch();
  
  const { i18n } = useTranslation();

  useEffect(() => {
    const dir = isRtlLanguage(i18n.language) ? 'rtl' : 'ltr';
    //document.documentElement.setAttribute('dir', dir);
    document.documentElement.setAttribute('lang', i18n.language);
  }, [i18n.language]);

 
  
  return (
    <Router basename='/web/APIExplorer'>
      <div className="App">
        <Routes />
      </div>
    </Router>
  );
}

export default App;
