import React from 'react';
import { createRoot } from 'react-dom/client'; // Import from react-dom/client
import { Provider } from 'react-redux';
import configureStore from '../src/store/configureStore';
import App from './App';
import './index.css';
import './i18n';
import store from '../src/store/configureStore';


const rootElement = document.getElementById('root') as HTMLElement;

// Use createRoot from react-dom/client
const root = createRoot(rootElement);
root.render(
  <Provider store={store}>
    <App />
  </Provider>
);
